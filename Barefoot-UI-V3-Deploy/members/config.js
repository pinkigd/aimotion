/* Accounts and payment settings. Everything here is public by design: never put a "service_role" or secret key in this file.
   While supabaseUrl is empty, logging in stays hidden. While buyUrl is empty, the plan shows as opening soon. */
window.BAREFOOT_MEMBERS = {
  supabaseUrl: "",
  supabaseKey: "",      // the "anon" / "publishable" key
  google: false,        // true once Google sign-in is switched on in Supabase
  price: "$29",
  buyUrl: ""            // checkout link from the payment company
};
