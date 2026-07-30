import { createClient } from "@supabase/supabase-js";
import { config } from "dotenv";

config();
const SUPABASE_URL = process.env.SUPABASE_URL;
const SUPABASE_KEY = process.env.SUPABASE_KEY;

export const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);

const { data, error } = await supabase.from("budget_allocation").insert({
  unit: "8200",
  benefitType: "giftCard",
  month: "june",
  allocatedAmount: 10917,
});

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
