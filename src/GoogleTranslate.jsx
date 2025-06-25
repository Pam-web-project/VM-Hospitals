import { useEffect } from "react";

function GoogleTranslate() {
  useEffect(() => {
    const script = document.createElement("script");
    script.src =
      "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
    script.async = true;
    document.body.appendChild(script);
    window.googleTranslateElementInit = () => {
      new window.google.translate.TranslateElement(
        {
          pageLanguage: "en",
          includedLanguages: "en,hi,ta,fr",
        },
       
        undefined
      );
    };
  }, []);

  return null; 
}

export default GoogleTranslate;
