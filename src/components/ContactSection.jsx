import React, { useState } from "react";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Button } from "./ui/button";
import { ArrowTag } from "./ui/arrowTag";
import { submitContactMessage } from "../api/contactApi";
import { useTranslation } from "../utils/translations";
import GoogleMap from "./GoogleMap";
import { getBureaux } from "../api/bureauxApi";

export function ContactSection({ language = "FR" }) {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    company: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);
  const { t } = useTranslation(language);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);
    // console.log("Envoi du message:", formData);
    try {
      const contactData = {
        name: `${formData.firstName} ${formData.lastName}`.trim(),
        email: formData.email,
        phone: formData.phone || null,
        company: formData.company || null,
        subject: "Nouveau message depuis le site web",
        message: formData.message,
        source: "Site web - LinkAfrica",
      };

      if (!contactData.name || !contactData.email || !contactData.message) {
        throw new Error("Les champs nom, email et message sont obligatoires");
      }

      await submitContactMessage(contactData);
      setSubmitStatus("success");
      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        company: "",
        message: "",
      });
    } catch (error) {
      console.error("Erreur:", error);
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Récupère les bureaux et expose trois variables : numero, email, localisation
  const [bureaux, setBureaux] = useState([]);
  const [numero, setNumero] = useState("");
  const [email, setEmail] = useState("");
  const [localisation, setLocalisation] = useState({
    latitude: null,
    longitude: null,
  });
  const [street, setStreet] = useState("");
  const [neighborhood, setNeighborhood] = useState("");
  const [city, setCity] = useState("");
  const [postalCode, setPostalCode] = useState("");
  const [country, setCountry] = useState("");
  const [bureauxLoading, setBureauxLoading] = useState(false);
  const [bureauxError, setBureauxError] = useState(null);

  React.useEffect(() => {
    let mounted = true;
    const loadBureaux = async () => {
      setBureauxLoading(true);
      setBureauxError(null);
      try {
        const data = await getBureaux();
        if (!mounted) return;
        setBureaux(data);

        // On prend par défaut le premier bureau si l'API renvoie un tableau,
        // adaptez la logique si vous devez cibler un bureau précis.
        const primary = Array.isArray(data) ? data[0] : data;

        let phone = primary.phones;
        const mail = primary.email;
        const latitude = primary.latitude;
        const longitude = primary.longitude;
        const streetValue = primary.street;
        const neighborhoodValue = primary.neighborhood;
        const cityValue = primary.city;
        const postalCodeValue = primary.postal_code;
        const countryValue = primary.country;
        // const address = `${street}, ${neighborhood}, ${city}, ${postal_code}, ${country}`;

        if (Array.isArray(phone)) {
          phone = phone.join(" / ");
        }
        // Si le backend renvoie une chaîne JSON (avec [ et "]), on la nettoie
        else if (typeof phone === "string") {
          try {
            // On tente de parser la chaîne en JSON pour voir si c’est un tableau valide
            const parsed = JSON.parse(phone);
            phone = Array.isArray(parsed) ? parsed.join(" / ") : phone;
          } catch {
            // Si ce n’est pas du JSON, on retire juste les crochets et guillemets
            phone = phone.replace(/[\[\]"]/g, "");
          }
        }

        

        setNumero(phone);
        setEmail(mail);
        setLocalisation({ latitude, longitude });
        setStreet(streetValue || "");
        setNeighborhood(neighborhoodValue || "");
        setCity(cityValue || "");
        setPostalCode(postalCodeValue || "");
        setCountry(countryValue || "");
      } catch (err) {
        if (!mounted) return;
        console.error("Erreur getBureaux:", err);
        setBureauxError(err);
      } finally {
        if (!mounted) return;
        setBureauxLoading(false);
      }
    };

    loadBureaux();
    return () => {
      mounted = false;
    };
  }, [language]);

  // variables disponibles : numero, email, localisation { latitude, longitude, address }
  return (
    <div id="contact" className="py-20 bg-white px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Left Column */}
          <div className="space-y-8">
            <div>
              <h2 className="text-4xl lg:text-5xl special1 font-bold text-foreground mb-6">
                {t("contactTitle")}
              </h2>
              <p className=" text-foreground text-lg">{t("contactSubtitle")}</p>
            </div>

            <div className="space-y-6">
              <div>
                <h3 className="font-medium text-foreground mb-1">
                  {t("contactPhone")}
                </h3>
                <p className="text-muted-foreground">{numero}</p>
              </div>

              <div>
                <h3 className="font-medium text-foreground mb-1">
                  {t("contactEmail")}
                </h3>
                <p className="text-muted-foreground">{email}</p>
              </div>

              <div>
                <h3 className="font-medium text-foreground mb-1">
                  {t("contactOffice")}
                </h3>
                <div className="text-muted-foreground">
                  {/* {t("contactAddress")
                    .split("\n")
                    .map((line, index) => (
                      <React.Fragment key={index}>
                        {line}
                        {index < t("contactAddress").split("\n").length - 1 && (
                          <br />
                        )}
                      </React.Fragment>
                    ))} */}

                  <div>
                    <p>{street}</p>
                    <p>
                      {neighborhood}, {city}
                    </p>
                    <p>
                      {postalCode}, {country}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Form */}
          <div className="bg-card with-left-bar shadow-md  p-8">
            <div className="mb-6">
              <h3 className="text-2xl font-bold text-foreground mb-2">
                {t("contactFormTitle")}
              </h3>
              <p className="text-muted-foreground">
                {t("contactFormSubtitle")}
              </p>
            </div>

            <form className="space-y-4" onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-foreground mb-2 block">
                    {t("firstName")}
                  </label>
                  <Input
                    className="shadow-sm"
                    placeholder={t("firstName")}
                    type="text"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div>
                  <label className="text-sm font-medium select-none text-foreground mb-2 block">
                    {t("lastName")}
                  </label>
                  <Input
                    className="shadow-sm"
                    placeholder={t("lastName")}
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleInputChange}
                    required
                  />
                </div>
              </div>

              <div>
                <label className="text-sm font-medium select-none  text-foreground mb-2 block">
                  {t("email")}
                </label>
                <Input
                  className="shadow-sm"
                  placeholder="votre.email@entreprise.com"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div>
                <label className="text-sm font-medium select-none text-foreground mb-2 block">
                  {t("phone")}
                </label>
                <Input
                  className="shadow-sm"
                  placeholder="+228 XX XX XX XX"
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div>
                <label className="text-sm font-medium select-none text-foreground mb-2 block">
                  {t("company")}
                </label>
                <Input
                  className="shadow-sm"
                  placeholder={
                    language === "FR"
                      ? "Nom de votre entreprise"
                      : "Your company name"
                  }
                  name="company"
                  value={formData.company}
                  onChange={handleInputChange}
                />
              </div>

              <div>
                <label className="text-sm font-medium select-none text-foreground mb-2 block">
                  {t("message")}
                </label>
                <Textarea
                  placeholder={
                    language === "FR"
                      ? "Décrivez votre projet ou vos besoins..."
                      : "Describe your project or needs..."
                  }
                  className="min-h-[120px] resize-none shadow-sm"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  required
                />
              </div>

              {submitStatus === "success" && (
                <div className="p-4 bg-green-50 border border-green-200 rounded-lg text-green-800">
                  {t("successMessage")}
                </div>
              )}

              {submitStatus === "error" && (
                <div className="p-4 bg-red-50 border border-red-200 rounded-lg text-red-800">
                  {t("errorMessage")}
                </div>
              )}

              <div className="flex justify-center items-center">
                <ArrowTag
                  type="submit"
                  onClick={handleSubmit}
                  disabled={isSubmitting}
                  className="w-auto backdrop-blur-md select-none text-black hover:bg-green-800 hover:text-white"
                >
                  {isSubmitting ? (
                    <>
                      <div className="animate-spin rounded-full select-none h-5 w-5 border-b-2 border-current mr-3"></div>
                      {t("sending")}
                    </>
                  ) : (
                    t("sendMessage")
                  )}
                </ArrowTag>
              </div>
            </form>
          </div>
        </div>
        <div className="mt-16">
          <GoogleMap
            latitude={6.14825}
            longitude={1.207583}
            className="w-full h-96 rounded-md"
          />
        </div>
      </div>
    </div>
  );
}
