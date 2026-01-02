import React, { useState } from 'react';

export default function AmazonProductClassifier() {
  const [supabaseUrl, setSupabaseUrl] = useState('');
  const [supabaseKey, setSupabaseKey] = useState('');
  const [isConnected, setIsConnected] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const testConnection = async () => {
    if (!supabaseUrl || !supabaseKey) {
      setError('Please enter both Supabase URL and Anon Key');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const response = await fetch(`${supabaseUrl}/rest/v1/amazon_product_type_keyword?limit=1`, {
        headers: {
          'apikey': supabaseKey,
          'Authorization': `Bearer ${supabaseKey}`
        }
      });

      if (response.ok) {
        setIsConnected(true);
        setError('');
      } else {
        throw new Error('Connection failed - check your credentials');
      }
    } catch (err) {
      setError(err.message);
      setIsConnected(false);
    } finally {
      setLoading(false);
    }
  };

  const classifyProduct = async () => {
    if (!isConnected) {
      setError('Please connect to Supabase first');
      return;
    }

    if (!searchQuery.trim()) {
      setError('Please enter a product keyword');
      return;
    }

    setLoading(true);
    setError('');
    setResults(null);

    try {
      const productTypeResponse = await fetch(
        `${supabaseUrl}/rest/v1/amazon_product_type_keyword?or=(item_type_keyword.ilike.%25${encodeURIComponent(searchQuery)}%25,product_type.ilike.%25${encodeURIComponent(searchQuery)}%25)&limit=3`,
        {
          headers: {
            'apikey': supabaseKey,
            'Authorization': `Bearer ${supabaseKey}`,
            'Content-Type': 'application/json'
          }
        }
      );

      if (!productTypeResponse.ok) {
        throw new Error('Failed to query product types');
      }

      const productTypes = await productTypeResponse.json();

      if (productTypes.length === 0) {
        setError('No matching products found');
        setLoading(false);
        return;
      }

      const enhancedResults = await Promise.all(
        productTypes.map(async (product) => {
          try {
            const browseNodeResponse = await fetch(
              `${supabaseUrl}/rest/v1/amazon_browse_node_query?item_type_keyword.eq.${encodeURIComponent(product.item_type_keyword)}&limit=1`,
              {
                headers: {
                  'apikey': supabaseKey,
                  'Authorization': `Bearer ${supabaseKey}`,
                  'Content-Type': 'application/json'
                }
              }
            );

            if (browseNodeResponse.ok) {
              const browseNodes = await browseNodeResponse.json();
              return {
                ...product,
                browseNode: browseNodes[0] || null
              };
            }
            return { ...product, browseNode: null };
          } catch {
            return { ...product, browseNode: null };
          }
        })
      );

      setResults(enhancedResults);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !loading) {
      classifyProduct();
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'rgb(3, 12, 27)',
      color: '#ffffff',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Oxygen", "Ubuntu", "Cantarell", "Fira Sans", "Droid Sans", "Helvetica Neue", sans-serif',
      WebkitFontSmoothing: 'antialiased',
      MozOsxFontSmoothing: 'grayscale'
    }}>
      <style>{`
        @keyframes headerRotate {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>

      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '20px' }}>
        {/* Hero Header */}
        <header style={{
          textAlign: 'center',
          margin: '20px 0 40px',
          padding: '40px',
          background: 'rgba(3, 12, 27, 0.6)',
          borderRadius: '20px',
          backdropFilter: 'blur(10px)',
          border: '1.5px solid rgba(157, 78, 221, 0.5)',
          position: 'relative',
          overflow: 'hidden'
        }}>
          <div style={{
            content: '""',
            position: 'absolute',
            top: '-50%',
            left: '-50%',
            width: '200%',
            height: '200%',
            background: 'radial-gradient(circle, rgba(157, 78, 221, 0.3) 0%, transparent 70%)',
            animation: 'headerRotate 30s linear infinite',
            opacity: 0.3,
            zIndex: 0
          }} />
          <div style={{ position: 'relative', zIndex: 1 }}>
            <h1 style={{
              fontSize: '72px',
              fontWeight: 700,
              margin: 0,
              color: '#ffffff',
              letterSpacing: '-2px',
              textShadow: '0 0 25px rgba(255, 255, 255, 0.6), 0 0 50px rgba(255, 255, 255, 0.4), 0 0 100px rgba(157, 78, 221, 0.4)'
            }}>
              Amazon Product Classifier
            </h1>
            <div style={{
              fontSize: '20px',
              color: 'rgba(255, 255, 255, 0.8)',
              margin: '12px 0 8px'
            }}>
              Search and classify Amazon products with browse node mapping
            </div>
            <div style={{
              fontSize: '14px',
              color: 'rgb(157, 78, 221)',
              letterSpacing: '1px',
              textTransform: 'uppercase',
              fontWeight: 500,
              marginTop: '8px'
            }}>
              POWERED BY CURV
            </div>
          </div>
        </header>

        {/* Credentials Panel */}
        <div style={{
          background: 'rgba(0, 0, 0, 0.4)',
          backdropFilter: 'blur(12px)',
          border: '1px solid rgba(157, 78, 221, 0.15)',
          borderRadius: '16px',
          padding: '24px',
          boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3)',
          marginBottom: '24px',
          animation: 'fadeIn 500ms ease-in-out'
        }}>
          <h2 style={{ 
            margin: '0 0 20px', 
            color: 'rgb(157, 78, 221)', 
            fontSize: '24px',
            fontWeight: 600 
          }}>
            Connection Settings
          </h2>
          
          <div style={{ marginBottom: '20px' }}>
            <label style={{ 
              display: 'block', 
              marginBottom: '8px', 
              fontSize: '14px', 
              color: 'rgba(255, 255, 255, 0.7)',
              fontWeight: 500
            }}>
              Supabase URL
            </label>
            <input
              type="text"
              value={supabaseUrl}
              onChange={(e) => setSupabaseUrl(e.target.value)}
              placeholder="https://your-project.supabase.co"
              style={{
                width: '100%',
                padding: '12px',
                background: '#0f172a',
                border: '1px solid #334155',
                borderRadius: '8px',
                color: 'white',
                fontSize: '14px',
                boxSizing: 'border-box',
                transition: 'all 300ms ease-in-out'
              }}
            />
          </div>

          <div style={{ marginBottom: '20px' }}>
            <label style={{ 
              display: 'block', 
              marginBottom: '8px', 
              fontSize: '14px', 
              color: 'rgba(255, 255, 255, 0.7)',
              fontWeight: 500
            }}>
              Supabase Anon Key
            </label>
            <input
              type="password"
              value={supabaseKey}
              onChange={(e) => setSupabaseKey(e.target.value)}
              placeholder="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
              style={{
                width: '100%',
                padding: '12px',
                background: '#0f172a',
                border: '1px solid #334155',
                borderRadius: '8px',
                color: 'white',
                fontSize: '14px',
                boxSizing: 'border-box',
                transition: 'all 300ms ease-in-out'
              }}
            />
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '15px', flexWrap: 'wrap' }}>
            <button
              onClick={testConnection}
              disabled={loading}
              style={{
                padding: '12px 24px',
                background: isConnected ? 'rgba(16, 185, 129, 0.2)' : 'linear-gradient(135deg, rgb(157, 78, 221) 0%, #c084fc 100%)',
                color: 'white',
                border: 'none',
                borderRadius: '12px',
                fontSize: '14px',
                fontWeight: 600,
                cursor: loading ? 'not-allowed' : 'pointer',
                opacity: loading ? 0.6 : 1,
                transition: 'all 300ms ease-in-out',
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
                boxShadow: isConnected ? 'none' : '0 8px 25px rgba(157, 78, 221, 0.4), 0 0 20px rgba(157, 78, 221, 0.2)'
              }}
            >
              {loading ? 'CONNECTING...' : isConnected ? 'CONNECTED ✓' : 'CONNECT'}
            </button>

            {isConnected && (
              <span style={{
                padding: '8px 16px',
                background: 'rgba(16, 185, 129, 0.2)',
                border: '1px solid #10b981',
                borderRadius: '20px',
                fontSize: '14px',
                color: '#10b981',
                fontWeight: 500
              }}>
                ● Connected
              </span>
            )}
          </div>
        </div>

        {/* Search Panel */}
        <div style={{
          background: 'rgba(0, 0, 0, 0.4)',
          backdropFilter: 'blur(12px)',
          border: '1px solid rgba(157, 78, 221, 0.15)',
          borderRadius: '16px',
          padding: '24px',
          boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3)',
          marginBottom: '24px',
          animation: 'fadeIn 500ms ease-in-out'
        }}>
          <h2 style={{ 
            margin: '0 0 20px', 
            color: 'rgb(157, 78, 221)', 
            fontSize: '24px',
            fontWeight: 600
          }}>
            Product Search
          </h2>
          
          <div style={{ marginBottom: '20px' }}>
            <label style={{ 
              display: 'block', 
              marginBottom: '8px', 
              fontSize: '14px', 
              color: 'rgba(255, 255, 255, 0.7)',
              fontWeight: 500
            }}>
              Enter Product Keyword or Description
            </label>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="e.g., wireless bluetooth headphones"
              style={{
                width: '100%',
                padding: '16px',
                background: '#0f172a',
                border: '1px solid #334155',
                borderRadius: '8px',
                color: 'white',
                fontSize: '16px',
                boxSizing: 'border-box',
                transition: 'all 300ms ease-in-out'
              }}
            />
          </div>

          <button
            onClick={classifyProduct}
            disabled={loading || !isConnected}
            style={{
              padding: '12px 40px',
              background: 'linear-gradient(135deg, rgb(157, 78, 221) 0%, #c084fc 100%)',
              color: 'white',
              border: 'none',
              borderRadius: '12px',
              fontSize: '14px',
              fontWeight: 600,
              cursor: loading || !isConnected ? 'not-allowed' : 'pointer',
              opacity: loading || !isConnected ? 0.6 : 1,
              transition: 'all 300ms ease-in-out',
              width: '100%',
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
              boxShadow: loading || !isConnected ? 'none' : '0 8px 25px rgba(157, 78, 221, 0.4), 0 0 20px rgba(157, 78, 221, 0.2)'
            }}
            onMouseEnter={(e) => {
              if (!loading && isConnected) {
                e.target.style.transform = 'translateY(-2px)';
                e.target.style.boxShadow = '0 12px 40px rgba(157, 78, 221, 0.5)';
              }
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = 'translateY(0)';
              e.target.style.boxShadow = loading || !isConnected ? 'none' : '0 8px 25px rgba(157, 78, 221, 0.4), 0 0 20px rgba(157, 78, 221, 0.2)';
            }}
          >
            {loading ? 'CLASSIFYING...' : 'CLASSIFY PRODUCT'}
          </button>
        </div>

        {/* Error Display */}
        {error && (
          <div style={{
            background: 'rgba(239, 68, 68, 0.1)',
            border: '1px solid #ef4444',
            borderRadius: '8px',
            padding: '16px',
            marginBottom: '24px',
            color: '#ef4444',
            fontSize: '14px',
            animation: 'fadeIn 500ms ease-in-out'
          }}>
            {error}
          </div>
        )}

        {/* Results Display */}
        {results && results.length > 0 && (
          <div style={{ marginBottom: '40px' }}>
            <h2 style={{ 
              color: 'rgb(157, 78, 221)', 
              fontSize: '32px', 
              marginBottom: '24px',
              fontWeight: 600
            }}>
              Classification Results
            </h2>
            
            {results.map((result, index) => (
              <div
                key={index}
                style={{
                  background: 'linear-gradient(135deg, rgb(18, 11, 41), rgb(13, 18, 41))',
                  borderLeft: '4px solid rgb(157, 78, 221)',
                  padding: '24px',
                  borderRadius: '8px',
                  marginBottom: '20px',
                  animation: 'fadeIn 500ms ease-in-out',
                  animationDelay: `${index * 100}ms`,
                  animationFillMode: 'backwards'
                }}
              >
                <div style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  marginBottom: '20px',
                  paddingBottom: '15px',
                  borderBottom: '1px solid rgba(157, 78, 221, 0.2)'
                }}>
                  <span style={{
                    background: 'linear-gradient(135deg, rgb(157, 78, 221) 0%, #c084fc 100%)',
                    color: 'white',
                    padding: '6px 12px',
                    borderRadius: '20px',
                    fontSize: '14px',
                    fontWeight: 600,
                    marginRight: '15px',
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em'
                  }}>
                    Result {index + 1}
                  </span>
                </div>

                <div style={{ display: 'grid', gap: '20px' }}>
                  <div>
                    <div style={{ 
                      color: 'rgba(255, 255, 255, 0.7)', 
                      fontSize: '14px', 
                      marginBottom: '8px',
                      fontWeight: 500
                    }}>
                      Item Type Keyword (ITK)
                    </div>
                    <div style={{ 
                      fontSize: '20px', 
                      fontWeight: 600, 
                      color: 'rgb(157, 78, 221)' 
                    }}>
                      {result.item_type_keyword}
                    </div>
                  </div>

                  <div>
                    <div style={{ 
                      color: 'rgba(255, 255, 255, 0.7)', 
                      fontSize: '14px', 
                      marginBottom: '8px',
                      fontWeight: 500
                    }}>
                      Product Type
                    </div>
                    <div style={{ 
                      fontSize: '18px', 
                      fontWeight: 500,
                      color: '#ffffff'
                    }}>
                      {result.product_type}
                    </div>
                  </div>

                  {result.browseNode && (
                    <>
                      <div>
                        <div style={{ 
                          color: 'rgba(255, 255, 255, 0.7)', 
                          fontSize: '14px', 
                          marginBottom: '8px',
                          fontWeight: 500
                        }}>
                          Browse Node Path
                        </div>
                        <div style={{ 
                          fontSize: '14px', 
                          lineHeight: '1.6',
                          background: '#0f172a',
                          padding: '12px',
                          borderRadius: '8px',
                          borderLeft: '3px solid rgb(157, 78, 221)',
                          color: 'rgba(255, 255, 255, 0.7)'
                        }}>
                          {result.browseNode.browse_path || 'Not available'}
                        </div>
                      </div>

                      <div>
                        <div style={{ 
                          color: 'rgba(255, 255, 255, 0.7)', 
                          fontSize: '14px', 
                          marginBottom: '8px',
                          fontWeight: 500
                        }}>
                          Browse Node ID
                        </div>
                        <div style={{ 
                          fontSize: '18px', 
                          fontFamily: 'monospace',
                          color: 'rgb(157, 78, 221)',
                          fontWeight: 600
                        }}>
                          {result.browseNode.browse_node_id || 'Not available'}
                        </div>
                      </div>
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Footer */}
      <footer style={{
        textAlign: 'center',
        padding: '40px 0',
        marginTop: '60px',
        opacity: 0.6,
        borderTop: '1px solid rgba(157, 78, 221, 0.5)'
      }}>
        <div style={{
          fontWeight: 600,
          fontSize: '16px',
          color: '#ffffff',
          marginBottom: '8px'
        }}>
          Amazon Product Classifier
        </div>
        <div style={{
          fontSize: '12px',
          color: 'rgba(255, 255, 255, 0.7)',
          marginBottom: '16px'
        }}>
          Supabase-powered product classification and browse node mapping
        </div>
        <div style={{
          fontSize: '11px',
          color: 'rgba(255, 255, 255, 0.7)',
          letterSpacing: '0.5px'
        }}>
          Produced By Danny McMillan | CURV Tools | A Seller Sessions Production 2025
        </div>
      </footer>
    </div>
  );
}
