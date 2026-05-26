import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://ynrxzkgdzykywlxxnfin.supabase.co";

const supabaseKey =
  "sb_publishable_-sfNdnSiIgt_aO3WMYDTjw_TDzgWy7w";

export const supabase = createClient(
  supabaseUrl,
  supabaseKey
);