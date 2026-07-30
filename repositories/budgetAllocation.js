import { supabase } from "../DB/supabase";

export async function create(budgetData) {
  const { data, error } = await supabase
    .from("budget_allocation")
    .insert(budgetData);
  if (error) {
    throw error;
  }
  return data;
}
