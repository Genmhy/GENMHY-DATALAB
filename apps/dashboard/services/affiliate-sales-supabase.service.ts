import { supabase } from "@genmhy/database";

export async function getAffiliateSales() {
  const { data, error } = await supabase
    .from("affiliate_sales")
    .select("*")
    .order("created_at", {
      ascending: false,
    });

  console.log("AFFILIATE SALES DATA");
  console.log(JSON.stringify(data, null, 2));

  console.log("AFFILIATE SALES ERROR");
  console.log(JSON.stringify(error, null, 2));

  if (error) {
    throw error;
  }

  return data ?? [];
}
