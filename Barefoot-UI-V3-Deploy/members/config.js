/* Accounts and payment settings. Everything here is public by design: never put a "service_role" or secret key in this file.
   While supabaseUrl is empty, logging in stays hidden. While a plan's buyUrl is empty, it shows as not on sale yet. */
window.BAREFOOT_MEMBERS = {
  supabaseUrl: "",
  supabaseKey: "",      // the "anon" / "publishable" key
  google: false,        // true once Google sign-in is switched on in Supabase
  plans: {              // buyUrl: that plan's checkout link from the payment company
    monthly: { price: 29,  buyUrl: "" },
    yearly:  { price: 149, buyUrl: "" }
  }
};
