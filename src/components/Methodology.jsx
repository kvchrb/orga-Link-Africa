import { ArrowPathIcon, CloudArrowUpIcon, FingerPrintIcon, LockClosedIcon } from '@heroicons/react/24/outline'

const features = [
  {
    name: 'Collecte et planification des exignences',
    description:
      'Avant le lancement de tout projet, nous obtenons toutes les informations nécessaires à sa mise en œuvre. Notre équipe vous engagera ensuite dans des appels et des échanges de documents connexes pour comprendre la portée du projet.',
    icon: CloudArrowUpIcon,
  },
  {
    name: 'Implémentation',
    description:
      'Après avoir obtenu des informations adéquates issues de la recherche, notre équipe entamera le processus d’actualisation de votre solution. Cela peut inclure le développement de logiciels et les intégrations de systèmes.',
    icon: LockClosedIcon,
  },
  {
    name: 'Essais et production',
    description:
      'Notre environnement de test robuste est toujours prêt à consolider votre confiance dans le produit développé. La portée des tests peut inclure des tests de charge et de régression, ainsi que des tests de conformité et de certification. Après avoir passé la phase de test, votre produit sera prêt à entrer en production.',
    icon: ArrowPathIcon,
  },
  {
    name: 'Service et Maintenance',
    description:
      "Nous fournissons un support technique pour les solutions mises en œuvre sur les appareils POS. Notre centre de réparation de matériel POS certifié de niveau 3 dispose de toutes les ressources nécessaires à l'entretien et à la maintenance.",
    icon: FingerPrintIcon,
  },
]

export default function Example() {
  return (
    <div className="bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl lg:text-center">

          <p className="mt-2 text-4xl font-semibold tracking-tight text-pretty text-gray-900 sm:text-5xl lg:text-balance">
            Notre Méthodologie
          </p>
          <p className="mt-6 text-lg/8 text-gray-700">
            Découvrez les avantages qui nous distinguent
          </p>
        </div>
        <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-4xl">
          <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-10 lg:max-w-none lg:grid-cols-2 lg:gap-y-16">
            {features.map((feature) => (
              <div key={feature.name} className="relative pl-16">
                <dt className="text-base/7 font-semibold text-gray-900">
                  <div className="absolute top-0 left-0 flex size-10 items-center justify-center rounded-lg bg-none">
                    <feature.icon aria-hidden="true" className="size-6 text-green-800" />
                  </div>
                  {feature.name}
                </dt>
                <dd className="mt-2 text-base/7 text-gray-600">{feature.description}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </div>
  )
}
