# Supabase Artifact Connection v2 (With Authentication)

**Production-ready skill for connecting Supabase databases to Claude Desktop artifacts with proper two-phase authentication.**

## What Changed

**Previous Version Problems:**
- ❌ Only used URL + anon key (incomplete authentication)
- ❌ Attempted to query data immediately
- ❌ Failed with RLS permission errors
- ❌ Engineering feedback: "You can't actually 'Connect' with just those two values"

**v2 Solution:**
- ✅ Two-phase authentication: Project config (URL + anon key) + User auth (email/password)
- ✅ Login form automatically generated in artifacts
- ✅ Session management with persistence
- ✅ Works correctly with Row Level Security policies
- ✅ Uses REST API with native `fetch()` (avoids DataCloneError)

## Installation

1. Download `supabase-artifact-connection-v2.zip`
2. Open Claude Desktop → Settings → Capabilities → Skills
3. Click "Add Skill"
4. Select the zip file
5. Verify skill shows as "Active"

## Quick Test

After installation, try this prompt in Claude Desktop:

```
Create a Supabase dashboard showing data from my 'customers' table.

My project URL: https://yourproject.supabase.co
My anon key: eyJhbGc...

Include a login form for authentication.
```

**What happens:**
1. Claude generates artifact with login screen
2. User opens artifact, sees login form
3. User enters their Supabase Auth email/password (at runtime, NOT in prompt)
4. Artifact authenticates and displays data
5. Session persists on page refresh

## How It Works

The skill uses a custom REST API wrapper with authentication:

**Two-Phase Authentication:**
1. **Phase 1 - Project Config:** Initialize client with URL + anon key (from user prompt)
2. **Phase 2 - User Auth:** Authenticate with email/password via login form (at runtime)
3. **Session Management:** Store session token, use for all queries, persist on refresh

**REST API Wrapper:**
- Mimics Supabase client API (`.from().select().eq().limit()`)
- Includes authentication methods (`.auth.signInWithPassword()`, `.auth.signOut()`)
- Uses native `fetch()` under the hood (no DataCloneError)
- Works in Claude Desktop's artifact sandbox
- No external dependencies

## API Comparison

**Old (Broken) - No Authentication:**
```javascript
const supabase = createSupabaseClient(URL, KEY);
const { data } = await supabase.from('table').select('*').execute();
// ❌ FAILS: No authentication, RLS blocks access
```

**New (Working) - With Authentication:**
```javascript
// 1. Initialize (same as before)
const supabase = createSupabaseClient(URL, KEY);

// 2. Authenticate user (NEW!)
await supabase.auth.signInWithPassword({ email, password });

// 3. Query data (now works!)
const { data } = await supabase.from('table').select('*').execute();
// ✅ WORKS: Authenticated session token used
```

## Key Differences from Previous Version

1. **Authentication required** - Must login with email/password before querying
2. **Login form included** - Automatically generated in artifact template
3. **Session management** - Token persists across page refreshes
4. **No CDN script** - REST wrapper included directly in artifact
5. **`.execute()` required** - Must call at end of query chains
6. **Native fetch()** - No postMessage/Headers cloning issues

## Supported Queries

All read-only operations work:

```javascript
// Basic
.from('table').select('*').execute()

// Filters
.eq('status', 'active')
.gt('price', 100)
.ilike('name', '%search%')

// Sorting & Limits
.order('created_at', { ascending: false })
.limit(50)
```

## What's Not Supported

Write operations are blocked (same as v1):

- `.insert()` ❌
- `.update()` ❌
- `.delete()` ❌

Claude will refuse to generate these operations.

## Troubleshooting

**Error: "Invalid login credentials"**
- User email/password incorrect
- User doesn't exist in Supabase Auth
- **Fix:** Check Supabase Dashboard → Authentication → Users

**Error: "Row Level Security policy violation"**
- User authenticated but RLS policy blocks access
- **Fix:** Add RLS policy for authenticated users:
  ```sql
  CREATE POLICY "Allow authenticated users to read"
  ON table_name FOR SELECT TO authenticated USING (true);
  ```

**Error: "Table not found"**
- Table name typo or doesn't exist
- **Fix:** Verify table in Supabase Dashboard → Table Editor

**Login form not showing**
- Check browser console (F12) for JavaScript errors
- **Fix:** Verify `.hidden` class defined in CSS

## Testing Tools Included

- **test-connection.html** - Simple interactive connection tester
- **validate-auth-pattern.html** - Comprehensive validation comparing old vs new patterns

## Version History

- **v2.1** (2024-10-24): Added authentication (email/password login, session management)
- **v2.0** (2024-10-23): REST API wrapper fix for Claude Desktop artifacts
- **v1.0** (2024-10-23): Initial release (deprecated - incomplete auth)

---

**Status:** ✅ Production Ready - Tested against reference HTML implementation
**Last Updated:** 2024-10-24
