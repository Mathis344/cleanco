import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

export default function CleaningCompanyWebsite() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      {/* HERO */}
      <section className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white p-10 text-center">
        <motion.h1 
          initial={{ opacity: 0, y: -20 }} 
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-6xl font-bold mb-4">
          ProClean Services
        </motion.h1>
        <p className="text-lg md:text-xl mb-6">
          Votre partenaire de confiance pour un nettoyage impeccable
        </p>
        <Button className="text-lg px-6 py-3">Demander un devis</Button>
      </section>

      {/* SERVICES */}
      <section className="p-10 grid md:grid-cols-3 gap-6">
        {["Nettoyage résidentiel", "Nettoyage bureaux", "Nettoyage après travaux"].map((service, index) => (
          <Card key={index} className="rounded-2xl shadow-lg">
            <CardContent className="p-6">
              <h2 className="text-xl font-semibold mb-2">{service}</h2>
              <p>
                Service professionnel avec des produits écologiques pour un résultat impeccable.
              </p>
            </CardContent>
          </Card>
        ))}
      </section>

      {/* WHY US */}
      <section className="p-10 bg-white text-center">
        <h2 className="text-3xl font-bold mb-6">Pourquoi nous choisir ?</h2>
        <div className="grid md:grid-cols-3 gap-6">
          <div>
            <h3 className="font-semibold">✔ Qualité Premium</h3>
            <p>Un service haut de gamme à chaque intervention.</p>
          </div>
          <div>
            <h3 className="font-semibold">✔ Équipe fiable</h3>
            <p>Personnel formé, sérieux et discret.</p>
          </div>
          <div>
            <h3 className="font-semibold">✔ Tarifs compétitifs</h3>
            <p>Des prix justes adaptés à vos besoins.</p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="p-10 text-center">
        <h2 className="text-2xl font-bold mb-4">Besoin d'un nettoyage ?</h2>
        <Button className="px-6 py-3 text-lg">Contactez-nous</Button>
      </section>

      {/* FOOTER */}
      <footer className="bg-gray-800 text-white text-center p-6">
        <p>© 2026 ProClean Services - Tous droits réservés</p>
      </footer>
    </div>
  );
}
