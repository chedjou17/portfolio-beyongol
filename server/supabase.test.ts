import { describe, expect, it } from "vitest";

describe("Supabase Configuration", () => {
  it("should have valid Supabase environment variables", () => {
    const supabaseUrl = process.env.VITE_SUPABASE_URL;
    const supabaseKey = process.env.VITE_SUPABASE_ANON_KEY;

    expect(supabaseUrl).toBeDefined();
    expect(supabaseKey).toBeDefined();

    // Validate URL format
    expect(supabaseUrl).toMatch(/^https:\/\/.+\.supabase\.co$/);

    // Validate key format (should be a long string)
    expect(supabaseKey!.length).toBeGreaterThan(20);
  });

  it("should be able to initialize Supabase client", async () => {
    const supabaseUrl = process.env.VITE_SUPABASE_URL;
    const supabaseKey = process.env.VITE_SUPABASE_ANON_KEY;

    if (!supabaseUrl || !supabaseKey) {
      throw new Error("Supabase credentials not configured");
    }

    // Test basic HTTP request to Supabase
    try {
      const response = await fetch(`${supabaseUrl}/rest/v1/profile?limit=1`, {
        headers: {
          apikey: supabaseKey,
          Authorization: `Bearer ${supabaseKey}`,
        },
      });

      // We expect either 200 (success), 401 (auth issue), 403 (forbidden), or 404 (table not found) - all mean Supabase is reachable
      expect([200, 401, 403, 404]).toContain(response.status);
    } catch (error) {
      throw new Error(`Failed to connect to Supabase: ${error}`);
    }
  });
});
