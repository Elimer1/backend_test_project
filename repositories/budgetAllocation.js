import { supabase } from "../DB/supabase.js";

export async function create(budgetData) {
  const { data, error } = await supabase
    .from("budget_allocation")
    .insert(budgetData);
  if (error) {
    throw error.cause;
  }
  console.log(budgetData);
  return { ...data };
}

export async function getBudget(filter) {
  const { data, error } = await supabase
    .from("budget_allocation")
    .select(
      id,
      unit,
      benefitType,
      month,
      allocatedAmount,
      spend_transaction(spentAmount),
    )
    .match(filter);
  if (error) {
    throw error;
  }
  return data;
}

export async function getByTransaction(id) {
  const { data, error } = await supabase
    .from("budget_allocation")
    .select("spend_transaction(*)")
    .match(id);
}
