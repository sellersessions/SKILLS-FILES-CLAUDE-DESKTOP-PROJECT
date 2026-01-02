import React, { useState, useMemo } from 'react';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const PPC_DATA = {"summary":{"totalSpend":64027.04,"totalSales":320757.55,"totalImpressions":11787416,"totalClicks":110258,"totalOrders":26776,"avgCPC":0.6,"avgACOS":0.26,"avgROAS":5.2,"ctr":0.94},"placements":{"Product pages on Amazon":{"Spend":13760.25,"7 Day Total Sales":54008.84,"Impressions":6510012,"Clicks":26698,"7 Day Total Orders (#)":4363,"Total Advertising Cost of Sales (ACOS)":0.3,"Total Return on Advertising Spend (ROAS)":3.65,"CTR":0.41},"Rest of search on Amazon":{"Spend":25222.32,"7 Day Total Sales":117434.34,"Impressions":4781693,"Clicks":45075,"7 Day Total Orders (#)":9812,"Total Advertising Cost of Sales (ACOS)":0.26,"Total Return on Advertising Spend (ROAS)":5.21,"CTR":0.94},"Top of Search on Amazon":{"Spend":25044.47,"7 Day Total Sales":149314.37,"Impressions":495711,"Clicks":38485,"7 Day Total Orders (#)":12601,"Total Advertising Cost of Sales (ACOS)":0.22,"Total Return on Advertising Spend (ROAS)":6.71,"CTR":7.76}},"topCampaigns":{"UK-TY-SHORG-B0CT8V5DQV-SP-BMM-shoe+ organiser+":{"Spend":0.4,"7 Day Total Sales":53.32,"Total Return on Advertising Spend (ROAS)":133.29999999999998,"7 Day Total Orders (#)":2},"UK-DNO-BCB-XXXL-B0DS69SZH1-SP-PAT-B08R85M9GC":{"Spend":1.12,"7 Day Total Sales":74.92,"Total Return on Advertising Spend (ROAS)":89.19047619047619,"7 Day Total Orders (#)":2},"UK-IM-MNW-BL-B0937M19JZ-SP-EXACT-BRANDED KWS":{"Spend":0.24,"7 Day Total Sales":20.82,"Total Return on Advertising Spend (ROAS)":86.75,"7 Day Total Orders (#)":1},"UK-PXP-PREDATOR-150-B0FGY55SXP-SP-AUTO-CATCH ALL":{"Spend":0.07,"7 Day Total Sales":4.99,"Total Return on Advertising Spend (ROAS)":71.28571428571428,"7 Day Total Orders (#)":1},"UK-DNO-PEEL-COMBO-B0CFB4WHBD-SP-PAT-B0DX86BJMV":{"Spend":0.5,"7 Day Total Sales":26.62,"Total Return on Advertising Spend (ROAS)":53.24,"7 Day Total Orders (#)":1},"UK-FB-FTR(2)-GREEN-B0FJM1KTT1-SP-AUTO-CATCH ALL":{"Spend":19.620000000000005,"7 Day Total Sales":723.8199999999999,"Total Return on Advertising Spend (ROAS)":48.16307425593536,"7 Day Total Orders (#)":31},"UK-IM-INS(L)-B092JBLH2F-SP-EXACT-BRANDED KW":{"Spend":1.7800000000000002,"7 Day Total Sales":24.45,"Total Return on Advertising Spend (ROAS)":46.259523809523806,"7 Day Total Orders (#)":3},"UK-PXP-TRAPBOX-2X-B0DWFWNYB9-SP-AUTO-CATCH ALL":{"Spend":1.2,"7 Day Total Sales":24.14,"Total Return on Advertising Spend (ROAS)":43.709999999999994,"7 Day Total Orders (#)":2}}};

const COLORS = {
  primary: 'rgb(157, 78, 221)',
  secondary: 'rgb(200, 140, 255)',
  success: 'rgb(34, 197, 94)',
  warning: 'rgb(234, 179, 8)',
  danger: 'rgb(239, 68, 68)',
  text: 'rgba(255, 255, 255, 0.9)'
};

const PLACEMENT_COLORS = [COLORS.primary, COLORS.secondary, 'rgb(100, 200, 255)'];

export default function PPCDashboard() {
  const [activeTab, setActiveTab] = useState('overview');
  const { summary, placements, topCampaigns } = PPC_DATA;

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(value);
  };

  const formatNumber = (value) => {
    return new Intl.NumberFormat('en-US').format(value);
  };

  const placementData = Object.entries(placements).map(([name, data]) => ({
    name: name.replace(' on Amazon', ''),
    spend: data.Spend,
    sales: data['7 Day Total Sales'],
    impressions: data.Impressions,
    clicks: data.Clicks,
    orders: data['7 Day Total Orders (#)'],
    acos: data['Total Advertising Cost of Sales (ACOS)'],
    roas: data['Total Return on Advertising Spend (ROAS)'],
    ctr: data.CTR
  }));

  const topCampaignsData = Object.entries(topCampaigns).slice(0, 8).map(([name, data]) => ({
    name: name.length > 35 ? name.substring(0, 35) + '...' : name,
    fullName: name,
    roas: data['Total Return on Advertising Spend (ROAS)'],
    spend: data.Spend,
    sales: data['7 Day Total Sales'],
    orders: data['7 Day Total Orders (#)']
  }));

  const bestPlacement = placementData.reduce((best, curr) => 
    curr.roas > best.roas ? curr : best
  , placementData[0]);

  const worstPlacement = placementData.reduce((worst, curr) => 
    curr.roas < worst.roas ? curr : worst
  , placementData[0]);

  return (
    <div style={{ 
      minHeight: '100vh', 
      background: 'rgb(3, 12, 27)', 
      color: '#ffffff',
      padding: '2rem',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica", Arial, sans-serif'
    }}>
      {/* Header */}
      <div style={{
        textAlign: 'center',
        marginBottom: '2rem',
        padding: '2rem',
        background: 'rgba(255, 255, 255, 0.03)',
        borderRadius: '16px',
        border: '1px solid rgba(157, 78, 221, 0.3)',
        backdropFilter: 'blur(10px)'
      }}>
        <h1 style={{
          fontSize: '2.5rem',
          background: 'linear-gradient(135deg, rgb(157, 78, 221), rgb(200, 140, 255))',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
          marginBottom: '0.5rem'
        }}>PPC Performance Dashboard</h1>
        <p style={{ color: 'rgba(255, 255, 255, 0.6)', fontSize: '1rem' }}>
          30-Day Amazon Advertising Analysis | Aug 11 - Sep 9, 2025
        </p>
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem', flexWrap: 'wrap' }}>
        {['overview', 'placements', 'campaigns', 'insights'].map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            style={{
              padding: '0.75rem 1.5rem',
              background: activeTab === tab ? 'rgba(157, 78, 221, 0.2)' : 'rgba(255, 255, 255, 0.05)',
              border: `1px solid ${activeTab === tab ? 'rgb(157, 78, 221)' : 'rgba(157, 78, 221, 0.2)'}`,
              borderRadius: '8px',
              color: '#ffffff',
              cursor: 'pointer',
              fontSize: '0.95rem',
              transition: 'all 0.3s ease',
              boxShadow: activeTab === tab ? '0 0 20px rgba(157, 78, 221, 0.3)' : 'none'
            }}
          >
            {tab === 'overview' && '📊 Overview'}
            {tab === 'placements' && '🎯 Placement Analysis'}
            {tab === 'campaigns' && '🚀 Top Campaigns'}
            {tab === 'insights' && '💡 Insights'}
          </button>
        ))}
      </div>

      {/* Overview Tab */}
      {activeTab === 'overview' && (
        <>
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', 
            gap: '1.5rem',
            marginBottom: '2rem'
          }}>
            {[
              { label: 'Total Spend', value: formatCurrency(summary.totalSpend), subtitle: '1,422 campaigns' },
              { label: 'Total Sales', value: formatCurrency(summary.totalSales), subtitle: `${formatNumber(summary.totalOrders)} orders` },
              { label: 'Avg ROAS', value: `${summary.avgROAS.toFixed(2)}x`, subtitle: 'Return on ad spend' },
              { label: 'Avg ACOS', value: `${summary.avgACOS.toFixed(1)}%`, subtitle: 'Advertising cost' },
              { label: 'Total Impressions', value: `${(summary.totalImpressions / 1000000).toFixed(1)}M`, subtitle: `${formatNumber(summary.totalClicks)} clicks` },
              { label: 'CTR', value: `${summary.ctr.toFixed(2)}%`, subtitle: 'Click-through rate' }
            ].map((metric, idx) => (
              <div key={idx} style={{
                background: 'rgba(255, 255, 255, 0.03)',
                border: '1px solid rgba(157, 78, 221, 0.3)',
                borderRadius: '12px',
                padding: '1.5rem',
                backdropFilter: 'blur(10px)',
                transition: 'all 0.3s ease'
              }}>
                <div style={{ 
                  fontSize: '0.85rem', 
                  color: 'rgba(255, 255, 255, 0.6)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.5px',
                  marginBottom: '0.5rem'
                }}>{metric.label}</div>
                <div style={{ 
                  fontSize: '2rem', 
                  fontWeight: '700',
                  color: COLORS.primary,
                  marginBottom: '0.25rem'
                }}>{metric.value}</div>
                <div style={{ fontSize: '0.8rem', color: 'rgba(255, 255, 255, 0.5)' }}>
                  {metric.subtitle}
                </div>
              </div>
            ))}
          </div>

          <div style={{
            background: 'rgba(255, 255, 255, 0.03)',
            border: '1px solid rgba(157, 78, 221, 0.3)',
            borderRadius: '12px',
            padding: '2rem',
            marginBottom: '2rem',
            backdropFilter: 'blur(10px)'
          }}>
            <h3 style={{ fontSize: '1.25rem', marginBottom: '1.5rem', color: 'rgba(255, 255, 255, 0.9)' }}>
              Spend vs Sales by Placement
            </h3>
            <ResponsiveContainer width="100%" height={350}>
              <BarChart data={placementData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis dataKey="name" stroke={COLORS.text} />
                <YAxis stroke={COLORS.text} />
                <Tooltip 
                  contentStyle={{
                    backgroundColor: 'rgba(3, 12, 27, 0.95)',
                    border: '1px solid rgba(157, 78, 221, 0.3)',
                    borderRadius: '8px',
                    color: '#ffffff'
                  }}
                  formatter={(value) => formatCurrency(value)}
                />
                <Legend />
                <Bar dataKey="spend" fill={COLORS.primary} name="Spend" />
                <Bar dataKey="sales" fill={COLORS.success} name="Sales" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div style={{
            background: 'rgba(255, 255, 255, 0.03)',
            border: '1px solid rgba(157, 78, 221, 0.3)',
            borderRadius: '12px',
            padding: '2rem',
            marginBottom: '2rem',
            backdropFilter: 'blur(10px)'
          }}>
            <h3 style={{ fontSize: '1.25rem', marginBottom: '1.5rem', color: 'rgba(255, 255, 255, 0.9)' }}>
              Performance Metrics by Placement
            </h3>
            <ResponsiveContainer width="100%" height={350}>
              <BarChart data={placementData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis dataKey="name" stroke={COLORS.text} />
                <YAxis stroke={COLORS.text} />
                <Tooltip 
                  contentStyle={{
                    backgroundColor: 'rgba(3, 12, 27, 0.95)',
                    border: '1px solid rgba(157, 78, 221, 0.3)',
                    borderRadius: '8px',
                    color: '#ffffff'
                  }}
                  formatter={(value, name) => {
                    if (name === 'ROAS') return value.toFixed(2) + 'x';
                    if (name === 'CTR') return value.toFixed(2) + '%';
                    return value;
                  }}
                />
                <Legend />
                <Bar dataKey="roas" fill={COLORS.secondary} name="ROAS" />
                <Bar dataKey="ctr" fill={COLORS.warning} name="CTR" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </>
      )}

      {/* Placements Tab */}
      {activeTab === 'placements' && (
        <>
          <div style={{
            background: 'rgba(255, 255, 255, 0.03)',
            border: '1px solid rgba(157, 78, 221, 0.3)',
            borderRadius: '12px',
            padding: '1.5rem',
            overflowX: 'auto',
            backdropFilter: 'blur(10px)',
            marginBottom: '2rem'
          }}>
            <h3 style={{ fontSize: '1.25rem', marginBottom: '1.5rem', color: 'rgba(255, 255, 255, 0.9)' }}>
              Placement Comparison
            </h3>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ borderBottom: '2px solid rgba(157, 78, 221, 0.3)' }}>
                  {['Placement', 'Spend', 'Sales', 'ROAS', 'ACOS', 'Impressions', 'Clicks', 'CTR', 'Orders'].map(h => (
                    <th key={h} style={{
                      textAlign: 'left',
                      padding: '1rem',
                      fontSize: '0.85rem',
                      textTransform: 'uppercase',
                      letterSpacing: '0.5px',
                      color: 'rgba(255, 255, 255, 0.7)'
                    }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {placementData.map((p, idx) => (
                  <tr key={idx} style={{ borderBottom: '1px solid rgba(255, 255, 255, 0.05)' }}>
                    <td style={{ padding: '1rem' }}><strong>{p.name}</strong></td>
                    <td style={{ padding: '1rem' }}>{formatCurrency(p.spend)}</td>
                    <td style={{ padding: '1rem' }}>{formatCurrency(p.sales)}</td>
                    <td style={{ padding: '1rem' }}>
                      <span style={{
                        display: 'inline-block',
                        padding: '0.25rem 0.75rem',
                        borderRadius: '12px',
                        fontSize: '0.75rem',
                        fontWeight: '600',
                        background: p.roas >= 4 ? 'rgba(34, 197, 94, 0.2)' : p.roas >= 2 ? 'rgba(234, 179, 8, 0.2)' : 'rgba(239, 68, 68, 0.2)',
                        color: p.roas >= 4 ? 'rgb(34, 197, 94)' : p.roas >= 2 ? 'rgb(234, 179, 8)' : 'rgb(239, 68, 68)',
                        border: `1px solid ${p.roas >= 4 ? 'rgba(34, 197, 94, 0.3)' : p.roas >= 2 ? 'rgba(234, 179, 8, 0.3)' : 'rgba(239, 68, 68, 0.3)'}`
                      }}>
                        {p.roas.toFixed(2)}x
                      </span>
                    </td>
                    <td style={{ padding: '1rem' }}>{p.acos.toFixed(1)}%</td>
                    <td style={{ padding: '1rem' }}>{formatNumber(p.impressions)}</td>
                    <td style={{ padding: '1rem' }}>{formatNumber(p.clicks)}</td>
                    <td style={{ padding: '1rem' }}>{p.ctr.toFixed(2)}%</td>
                    <td style={{ padding: '1rem' }}>{formatNumber(p.orders)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div style={{
            background: 'rgba(255, 255, 255, 0.03)',
            border: '1px solid rgba(157, 78, 221, 0.3)',
            borderRadius: '12px',
            padding: '2rem',
            backdropFilter: 'blur(10px)'
          }}>
            <h3 style={{ fontSize: '1.25rem', marginBottom: '1.5rem', color: 'rgba(255, 255, 255, 0.9)' }}>
              Spend Distribution
            </h3>
            <ResponsiveContainer width="100%" height={350}>
              <PieChart>
                <Pie
                  data={placementData}
                  dataKey="spend"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={120}
                  label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(1)}%`}
                >
                  {placementData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={PLACEMENT_COLORS[index % PLACEMENT_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{
                    backgroundColor: 'rgba(3, 12, 27, 0.95)',
                    border: '1px solid rgba(157, 78, 221, 0.3)',
                    borderRadius: '8px',
                    color: '#ffffff'
                  }}
                  formatter={(value) => formatCurrency(value)}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </>
      )}

      {/* Campaigns Tab */}
      {activeTab === 'campaigns' && (
        <>
          <div style={{
            background: 'rgba(255, 255, 255, 0.03)',
            border: '1px solid rgba(157, 78, 221, 0.3)',
            borderRadius: '12px',
            padding: '2rem',
            marginBottom: '2rem',
            backdropFilter: 'blur(10px)'
          }}>
            <h3 style={{ fontSize: '1.25rem', marginBottom: '1.5rem', color: 'rgba(255, 255, 255, 0.9)' }}>
              Top 8 Campaigns by ROAS
            </h3>
            <ResponsiveContainer width="100%" height={500}>
              <BarChart data={topCampaignsData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis type="number" stroke={COLORS.text} />
                <YAxis type="category" dataKey="name" stroke={COLORS.text} width={250} />
                <Tooltip 
                  contentStyle={{
                    backgroundColor: 'rgba(3, 12, 27, 0.95)',
                    border: '1px solid rgba(157, 78, 221, 0.3)',
                    borderRadius: '8px',
                    color: '#ffffff'
                  }}
                  formatter={(value, name) => {
                    if (name === 'ROAS') return value.toFixed(2) + 'x';
                    return value;
                  }}
                />
                <Legend />
                <Bar dataKey="roas" fill={COLORS.primary} name="ROAS" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div style={{
            background: 'rgba(255, 255, 255, 0.03)',
            border: '1px solid rgba(157, 78, 221, 0.3)',
            borderRadius: '12px',
            padding: '1.5rem',
            overflowX: 'auto',
            backdropFilter: 'blur(10px)'
          }}>
            <h3 style={{ fontSize: '1.25rem', marginBottom: '1.5rem', color: 'rgba(255, 255, 255, 0.9)' }}>
              Top Performing Campaigns
            </h3>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ borderBottom: '2px solid rgba(157, 78, 221, 0.3)' }}>
                  {['Campaign Name', 'ROAS', 'Spend', 'Sales', 'Orders'].map(h => (
                    <th key={h} style={{
                      textAlign: 'left',
                      padding: '1rem',
                      fontSize: '0.85rem',
                      textTransform: 'uppercase',
                      letterSpacing: '0.5px',
                      color: 'rgba(255, 255, 255, 0.7)'
                    }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {topCampaignsData.map((c, idx) => (
                  <tr key={idx} style={{ borderBottom: '1px solid rgba(255, 255, 255, 0.05)' }}>
                    <td style={{ padding: '1rem' }} title={c.fullName}>{c.name}</td>
                    <td style={{ padding: '1rem' }}>
                      <span style={{
                        display: 'inline-block',
                        padding: '0.25rem 0.75rem',
                        borderRadius: '12px',
                        fontSize: '0.75rem',
                        fontWeight: '600',
                        background: c.roas >= 50 ? 'rgba(34, 197, 94, 0.2)' : c.roas >= 20 ? 'rgba(234, 179, 8, 0.2)' : 'rgba(239, 68, 68, 0.2)',
                        color: c.roas >= 50 ? 'rgb(34, 197, 94)' : c.roas >= 20 ? 'rgb(234, 179, 8)' : 'rgb(239, 68, 68)',
                        border: `1px solid ${c.roas >= 50 ? 'rgba(34, 197, 94, 0.3)' : c.roas >= 20 ? 'rgba(234, 179, 8, 0.3)' : 'rgba(239, 68, 68, 0.3)'}`
                      }}>
                        {c.roas.toFixed(2)}x
                      </span>
                    </td>
                    <td style={{ padding: '1rem' }}>{formatCurrency(c.spend)}</td>
                    <td style={{ padding: '1rem' }}>{formatCurrency(c.sales)}</td>
                    <td style={{ padding: '1rem' }}>{formatNumber(c.orders)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}

      {/* Insights Tab */}
      {activeTab === 'insights' && (
        <div style={{
          background: 'rgba(157, 78, 221, 0.1)',
          border: '1px solid rgba(157, 78, 221, 0.3)',
          borderRadius: '12px',
          padding: '2rem'
        }}>
          <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: COLORS.primary }}>
            🎯 Key Insights & Recommendations
          </h3>
          
          {[
            {
              title: '✅ Strong Overall Performance',
              color: COLORS.success,
              content: `Your campaigns deliver excellent results with a ${summary.avgROAS.toFixed(2)}x ROAS and only ${summary.avgACOS.toFixed(1)}% ACOS. This indicates highly efficient ad spend.`
            },
            {
              title: '🏆 Best Performing Placement',
              color: COLORS.primary,
              content: `${bestPlacement.name} delivers the highest ROAS at ${bestPlacement.roas.toFixed(2)}x with ${formatCurrency(bestPlacement.sales)} in sales from ${formatCurrency(bestPlacement.spend)} spend.`
            },
            {
              title: '💡 Optimization Opportunity',
              color: COLORS.warning,
              content: `${worstPlacement.name} has the lowest ROAS at ${worstPlacement.roas.toFixed(2)}x. Consider reallocating budget from ${worstPlacement.name} to ${bestPlacement.name}, testing different bid strategies, or analyzing which products perform best in each placement.`
            },
            {
              title: '📈 Budget Allocation',
              color: COLORS.secondary,
              content: placementData.map(p => 
                `${p.name}: ${formatCurrency(p.spend)} (${((p.spend / summary.totalSpend) * 100).toFixed(1)}%)`
              ).join('\n')
            },
            {
              title: '🎯 Action Items',
              color: COLORS.danger,
              content: `• Increase bids for top campaigns with ROAS above 50x
• Review campaigns with ROAS below 3x for pause/restructuring
• Test increasing ${bestPlacement.name} budget by 20%
• Monitor CTR trends - current average is ${summary.ctr.toFixed(2)}%
• Analyze 7 portfolios for cross-portfolio insights`
            }
          ].map((insight, idx) => (
            <div key={idx} style={{
              padding: '1rem',
              background: 'rgba(255, 255, 255, 0.03)',
              borderRadius: '8px',
              marginBottom: '1rem',
              borderLeft: `3px solid ${insight.color}`
            }}>
              <h4 style={{ color: insight.color, marginBottom: '0.5rem' }}>{insight.title}</h4>
              <p style={{ whiteSpace: 'pre-line', lineHeight: '1.6' }}>{insight.content}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}