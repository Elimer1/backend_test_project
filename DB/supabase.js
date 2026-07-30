import { createClient } from "@supabase/supabase-js";
const URL = process.env.SUPABASE_URL;
const KEY = process.env.SUPABASE_KEY;
export const supabase = createClient(
  "https://rbpkradvnbnlohjvhapk.supabase.co",
  "sb_publishable_SDnqkzgFk8BbWS32eHeB1Q_X0DA56E9",
);

// export async function create() {
//   await supabase.from("budget_alloca").select({
//     unit: "test",
//     benefitType: "test",
//     month: "test",
//     allocatedAmount: 826,
//   });
// }

// async function create() {
//   const { data } = supabase.from("users").select();
//   console.log(data);
//   return data;
// }
// create();
