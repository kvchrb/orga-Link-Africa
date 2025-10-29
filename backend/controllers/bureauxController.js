const { supabase } = require("../config/supabase");

// Récupérer tous les bureaux
exports.getBureaux = async (req, res) => {
  try {
    const { data, error } = await supabase
    .from("offices")
    .select("*");

    if (error) {
      console.error("Erreur de Connexion:", error);
      return res.status(400).json({ status: "fail", message: error.message });
    }
    return res.status(200).json({
      status: "success",
      results: data.length,
      data: { bureaux: data },
    });
  } catch (err) {
    console.error("Erreur inattendue:", err);
    return res.status(500).json({ status: "error", message: "Erreur serveur" });
  }
};
