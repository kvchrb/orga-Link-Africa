import React from 'react';
import { Gem, Rocket, Eye } from 'lucide-react';


const items = [
  {
    icon: (props) => (
      <svg
        width="full"
        height="full"
        viewBox="0 0 99 108"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        stroke="#00C159"
        strokeWidth="1"
        strokeLinecap="round"
        strokeLinejoin="round"
        {...props}
      >
        <path d="M36.3201 55.91V101.84L2.95996 36.65L36.3201 55.91Z" stroke="#00C159" strokeLinejoin="round" />
        <path d="M52.0701 13.5L32.0701 23.5L22.76 18.13L12.1501 12L32.1501 2L52.0701 13.5Z" stroke="#00C159" strokeLinejoin="round" />
        <path d="M32.0701 23.5L31.3101 24.8199L28.4399 29.8099L26.4001 33.36L22.01 40.99L9.14014 33.5599L2 29.4399L12.1501 12L22.76 18.13L32.0701 23.5Z" stroke="#00C159" strokeLinejoin="round" />
        <path d="M52.0701 13.5L46.3601 23.4301L38.6401 27.29L37.8701 28.6L34.9399 33.5699L34.1401 34.92V34.9301L28.6101 37.6899L22.01 40.99L26.4001 33.36L28.4399 29.8099L31.3101 24.8199L32.0701 23.5L52.0701 13.5Z" stroke="#00C159" strokeLinejoin="round" />
        <path d="M59.8 17.96L57.6001 19.0599L45.3501 25.1801V25.1899L39.8 27.96L38.6401 27.29L46.3601 23.4301L58.6401 17.29L59.8 17.96Z" stroke="#00C159" strokeLinejoin="round" />
        <path d="M50.05 57.1801L48.3 56.17L42.5 52.8199L33.78 47.79L28.3901 44.6801L30.4199 41.23L34.1401 34.9301V34.92L34.9399 33.5699L37.8701 28.6L38.6401 27.29L39.8 27.96L40.5701 30.16L41.03 31.48L43.5 38.51L47.6201 50.26L49.49 55.58L50.05 57.1801Z" stroke="#00C159" strokeLinejoin="round" />
        <path d="M53.8501 53.39L54.4099 55L50.05 57.1801L49.49 55.58L47.6201 50.26L43.5 38.51L41.03 31.48L40.5701 30.16L39.8 27.96L45.3501 25.1899V25.1801L57.6001 19.0599L59.8 17.96L61.9199 23.99L51.6699 29.11V29.12L46.3801 31.76L50.01 42.27L52.01 48.0599L53.8501 53.39Z" stroke="#00C159" strokeLinejoin="round" />
        <path d="M86.29 33.26L72.7 40.0599L68.3201 42.25L66.29 43.26L49.1599 33.37L46.3801 31.76L51.6699 29.12V29.11L61.9199 23.99L66.3801 21.76L86.29 33.26Z" stroke="#00C159" strokeLinejoin="round" />
        <path d="M95.48 68.52L62.1201 95.1899L42.1201 105.19L62.1201 89.2L75.48 78.52L95.48 68.52Z" stroke="#00C159" strokeLinejoin="round" />
        <path d="M95.48 68.52L75.48 78.52L62.1201 70.8099L56.3201 67.46L42.1201 59.26L48.3 56.17L50.05 57.1801L54.4099 55L56.3201 60.54L56.4299 60.86L62.1201 64.15L76.45 72.42L90.27 65.51L95.48 68.52Z" stroke="#00C159" strokeLinejoin="round" />
        <path d="M75.48 78.52L62.1201 89.2L42.1201 105.19V59.26L56.3201 67.46L62.1201 70.8099L75.48 78.52Z" stroke="#00C159" strokeLinejoin="round" />
        <path d="M48.3 56.17L42.1201 59.26V98.9399L36.3201 101.84V55.91L37.6001 55.27L42.5 52.8199L48.3 56.17Z" stroke="#00C159" strokeLinejoin="round" />
        <path d="M42.5 52.8199L37.6001 55.27L36.3201 55.91L2.95996 36.65L9.14014 33.5599L22.01 40.99L28.6101 37.6899L34.1401 34.9301L30.4199 41.23L28.3901 44.6801L33.78 47.79L42.5 52.8199Z" stroke="#00C159" strokeLinejoin="round" />
        <path d="M76.45 72.42L62.1201 64.15L56.4299 60.86L56.3201 60.54L54.4099 55L53.8501 53.39L52.01 48.0599L50.01 42.27L46.3801 31.76L49.1599 33.37L66.29 43.26L67.05 45.45L68.01 48.2L69.96 53.78L76.45 72.42Z" stroke="#00C159" strokeLinejoin="round" />
        <path d="M96.45 62.42L90.27 65.51L76.45 72.42L69.96 53.78L68.01 48.2L67.05 45.45L66.29 43.26L68.3201 42.25L72.7 40.0599L86.29 33.26L96.45 62.42Z" stroke="#00C159" strokeLinejoin="round" />
      </svg>
    ),
    title: 'VALUE',
    text:
      (
        <ul className="text-left space-y-2 text-[15px]  mx-auto max-w-xs group-hover:text-white">
          <li>
            <span className="font-semibold text-green-700 group-hover:text-white transition-colors duration-300">• Innovation :</span> toujours à la pointe des technologies de paiement.
          </li>
          <li>
            <span className="font-semibold text-green-700 group-hover:text-white transition-colors duration-300">• Fiabilité :</span> des solutions certifiées et éprouvées.
          </li>
          <li>
            <span className="font-semibold text-green-700 group-hover:text-white transition-colors duration-300">• Proximité :</span> un accompagnement adapté aux besoins locaux.
          </li>
          <li>
            <span className="font-semibold text-green-700 group-hover:text-white transition-colors duration-300">• Excellence :</span> engagement pour la qualité et la satisfaction client.
          </li>
        </ul>
      ),
  },
  {
      icon: (props) => (
        <svg width="48" height="48" viewBox="0 0 86 119" fill="none" xmlns="http://www.w3.org/2000/svg" stroke-width="4px" stroke-linecap="round" stroke-linejoin="round"><path d="M11.8699 64.8899C10.8999 59.9599 10.19 54.26 9.73999 47.78L5.47998 48.54C5.19998 48.59 4.94995 48.65 4.69995 48.75L4.54004 48.8298C3.88004 49.1098 3.33992 49.6 2.91992 50.28C2.29992 51.26 2 52.49 2 53.97V80.28L16.4099 82.0601C14.3499 75.5301 12.8299 69.8099 11.8699 64.8899Z" stroke="#00C159" stroke-linejoin="round"/><path d="M45.9299 38.98C45.8499 38.76 45.78 38.5498 45.73 38.3398C45.69 38.1898 45.6398 38.0399 45.5898 37.8899C43.4498 31.1899 40.8601 25.1199 37.8201 19.6599C36.3101 16.9499 34.69 14.4 32.96 12C32.05 12.21 31.1798 12.4999 30.3398 12.8599C30.0698 12.9699 29.8 13.1 29.54 13.23C29.28 13.36 29.02 13.5099 28.76 13.6599H28.75C25.42 15.5499 22.6198 18.7701 20.3298 23.3101C17.5398 28.8601 15.9699 35.51 15.6199 43.28C15.5899 43.81 15.5701 44.3399 15.5601 44.8699C15.5501 45.4699 15.54 46.0799 15.54 46.6899C15.54 52.5399 16.0899 58.5199 17.1899 64.6299C18.0799 69.6399 19.3701 74.67 21.0601 79.74C21.4201 80.85 21.81 81.9598 22.22 83.0798L43.7 95.48C45.96 91.75 47.63 87.4799 48.73 82.6699C49.12 80.9699 49.4399 79.2099 49.6799 77.3899C50.1399 74.0599 50.3699 70.53 50.3699 66.8C50.3699 57.89 48.8899 48.61 45.9299 38.98ZM38.4299 58.74C38.3099 58.81 38.1901 58.8699 38.0601 58.9199C36.6201 59.5599 34.92 59.3199 32.96 58.1899C32.81 58.0999 32.66 58.0099 32.51 57.9099C30.57 56.6799 28.9 54.8499 27.49 52.4199C25.98 49.8099 25.22 47.2798 25.22 44.8398C25.22 42.3998 25.98 40.7399 27.49 39.8799C28.21 39.4699 28.9999 39.2899 29.8599 39.3599C30.8099 39.4199 31.84 39.7899 32.96 40.4299C33.95 40.9999 34.88 41.7199 35.73 42.5999C36.72 43.5899 37.6199 44.7999 38.4299 46.1899C39.9399 48.8099 40.7 51.33 40.7 53.78C40.7 56.23 39.9399 57.87 38.4299 58.74Z" stroke="#00C159" stroke-linejoin="round"/><path d="M40.7 53.7801C40.7 56.2201 39.9399 57.8701 38.4299 58.7401C38.3099 58.8101 38.1901 58.87 38.0601 58.92C36.6201 59.56 34.92 59.32 32.96 58.19C32.81 58.1 32.66 58.01 32.51 57.91C30.57 56.68 28.9 54.85 27.49 52.42C25.98 49.81 25.22 47.2799 25.22 44.8399C25.22 42.3999 25.98 40.74 27.49 39.88C28.21 39.47 28.9999 39.29 29.8599 39.36C30.8099 39.42 31.84 39.79 32.96 40.43C33.95 41 34.88 41.72 35.73 42.6C36.72 43.59 37.6199 44.8 38.4299 46.19C39.9399 48.81 40.7 51.3301 40.7 53.7801Z" stroke="#00C159" stroke-linejoin="round"/><path d="M52.96 2L32.96 12C32.05 12.21 31.1798 12.4999 30.3398 12.8599C30.0698 12.9699 29.8 13.1 29.54 13.23L48.72 3.66992H48.74C50.06 2.89992 51.47 2.35 52.96 2Z" stroke="#00C159" stroke-linejoin="round"/><path d="M70.3699 56.8C70.3699 60.71 70.1199 64.3999 69.6099 67.8699L56.1799 74.5898C56.0199 76.7998 55.8101 78.87 55.5701 80.78C55.1701 84.03 54.66 86.84 54.05 89.24C53.95 89.65 53.84 90.06 53.72 90.47L43.7 95.48C45.96 91.75 47.63 87.4799 48.73 82.6699C49.12 80.9699 49.4399 79.2099 49.6799 77.3899C50.1399 74.0599 50.3699 70.53 50.3699 66.8C50.3699 57.89 48.8899 48.61 45.9299 38.98C45.8699 38.77 45.8 38.5598 45.73 38.3398C45.69 38.1898 45.6398 38.0399 45.5898 37.8899C43.4498 31.1899 40.8601 25.1199 37.8201 19.6599C36.3101 16.9499 34.69 14.4 32.96 12L52.96 2C58.18 9.24 62.3898 17.8699 65.5898 27.8899C68.7798 37.9099 70.3699 47.55 70.3699 56.8Z" stroke="#00C159" stroke-linejoin="round"/><path d="M63.9199 89.72V116.03L49.5 101.16C51.35 97.4599 52.75 93.9 53.72 90.47C53.84 90.06 53.95 89.65 54.05 89.24C54.66 86.84 55.1701 84.03 55.5701 80.78C55.8101 78.87 56.0199 76.7998 56.1799 74.5898L60.4399 80.27C61.5299 81.72 62.39 83.29 63 84.97C63.02 85.01 63.03 85.0599 63.04 85.0999C63.12 85.3099 63.19 85.51 63.24 85.71C63.69 87.12 63.9199 88.46 63.9199 89.72Z" stroke="#00C159" stroke-linejoin="round"/><path d="M83.9199 79.72V106.03L63.9199 116.03V89.72C63.9199 88.46 63.69 87.12 63.24 85.71C63.19 85.51 63.12 85.3099 63.04 85.0999C63.04 85.0599 63.02 85.01 63 84.97C62.39 83.29 61.5299 81.72 60.4399 80.27L56.1799 74.5898L69.6099 67.8699L76.1799 64.5898L80.4399 70.27C81.5299 71.72 82.39 73.29 83 74.97C83.61 76.66 83.9199 78.24 83.9199 79.72Z" stroke="#00C159" stroke-linejoin="round"/><path d="M21.0601 79.74L16.4099 82.0601C14.3499 75.5301 12.8299 69.8099 11.8699 64.8899C10.8999 59.9599 10.19 54.26 9.73999 47.78L15.5601 44.8699C15.5501 45.4699 15.54 46.0799 15.54 46.6899C15.54 52.5399 16.0899 58.5199 17.1899 64.6299C18.0799 69.6399 19.3701 74.67 21.0601 79.74Z" stroke="#00C159" stroke-linejoin="round"/><path d="M15.6199 43.29L4.69995 48.75L4.54004 48.8298" stroke="#00C159" stroke-linejoin="round"/><path d="M49.1199 3.46997L48.74 3.65991" stroke="#00C159" stroke-linejoin="round"/></svg>
      ),
    
    title: 'MISSION',
    text:
    <p className='text-[15px] pt-8 '>Faciliter l’adoption et l’utilisation des technologies de paiement électronique en Afrique, en offrant des solutions fiables, personnalisées et conformes aux standards internationaux.</p>
      ,
  },
  {
    icon: (props) => (
      <svg width="64" height="64" viewBox="0 0 96 95" fill="none" xmlns="http://www.w3.org/2000/svg" stroke-width="3px" stroke-linecap="round" stroke-linejoin="round"><path d="M2 25.7202V62.7603L13.26 56.3402V32.2202L2 25.7202Z" stroke="#00C159" stroke-linejoin="round"/><path d="M32.0198 25.8301V58.7802L31.4898 57.9001L31.0098 57.1101L26.7298 50.0602L26.5198 49.7101L26.3898 49.5001L21.9998 51.6702L20.7598 52.2802V19.3301L21.9998 20.0502L29.2398 24.2301L32.0198 25.8301Z" stroke="#00C159" stroke-linejoin="round"/><path d="M26.73 50.0601L22 52.76L2 62.76L13.26 56.34L22 51.97L26.52 49.71L26.73 50.0601Z" stroke="#00C159" stroke-linejoin="round"/><path d="M24.78 17.3203L20.76 19.3302V28.4702L13.26 32.2202L2 25.7202L22 15.7202L24.78 17.3203Z" stroke="#00C159" stroke-linejoin="round"/><path d="M43.5298 10.9302L40.7598 12.3202L39.5298 12.9302V22.0801L33.2598 25.2101L32.0198 25.8301L29.2398 24.2301L21.9998 20.0502L20.7598 19.3301L40.7598 9.33008L43.5298 10.9302Z" stroke="#00C159" stroke-linejoin="round"/><path d="M70.7891 9.43018V48.1501L59.5291 53.7802L54.5491 56.2701V61.2701L53.9191 61.5801L50.7891 63.1501V19.4302L52.0191 18.8202L59.5291 15.0602L70.7891 9.43018Z" stroke="#00C159" stroke-linejoin="round"/><path d="M65.8102 77.4202V78.8301L59.9102 82.1902L39.9102 92.1902L59.2502 81.1602L65.8102 77.4202Z" stroke="#00C159" stroke-linejoin="round"/><path d="M58.8709 69.3103L53.6009 72.3203L39.5309 80.3402L32.5209 69.3802L26.8709 60.5403L26.2109 59.5103L31.0109 57.1102L31.4909 57.9003L32.0209 58.7803L39.5309 55.0303V69.5703L48.8509 64.9103L54.3109 62.1803L54.5509 62.5503V64.8903L56.9209 66.2603L58.8709 69.3103Z" stroke="#00C159" stroke-linejoin="round"/><path d="M93.3108 57.11L73.3108 67.11L69.2808 64.78L59.9008 59.36L59.5308 59.15L59.1908 58.9501L54.5508 56.27L59.5308 53.78L70.7908 48.15L74.5508 46.27L93.3108 57.11Z" stroke="#00C159" stroke-linejoin="round"/><path d="M70.7893 9.43018L59.5293 15.0602L52.0193 18.8202L50.7893 19.4302L48.0193 17.8301L40.7593 13.6401L39.5293 12.9302L40.7593 12.3202L43.5293 10.9302L59.5293 2.93018L70.7893 9.43018Z" stroke="#00C159" stroke-linejoin="round"/><path d="M93.3105 57.1101V78.6501L73.3105 88.6501V67.1101L93.3105 57.1101Z" stroke="#00C159" stroke-linejoin="round"/><path d="M50.7893 19.4302V63.1501L48.5393 64.4302L39.5293 69.5702V12.9302L40.7593 13.6401L48.0193 17.8301L50.7893 19.4302Z" stroke="#00C159" stroke-linejoin="round"/><path d="M54.5493 61.27V62.0601L54.3093 62.1801L48.8493 64.91L39.5293 69.5701L48.5393 64.4301L50.7893 63.15L53.9193 61.58L54.5493 61.27Z" stroke="#00C159" stroke-linejoin="round"/><path d="M73.31 67.11V88.65L65.81 84.3101V77.42L59.25 81.16L39.91 92.1901L26.58 71.36L12.51 79.38L2 73.3101L26.21 59.51L26.87 60.54L32.52 69.38L39.53 80.34L53.6 72.3201L58.87 69.3101L60.55 68.36L56.92 66.26L54.55 64.89V56.27L59.19 58.9501L59.53 59.15L59.9 59.36L69.28 64.78L73.31 67.11Z" stroke="#00C159" stroke-linejoin="round"/><path d="M39.5295 22.0801V55.0302L32.0195 58.7802V25.8301L33.2595 25.2101L39.5295 22.0801Z" stroke="#00C159" stroke-linejoin="round"/><path d="M26.5198 49.7102L21.9998 51.9702L13.2598 56.3402V32.2202L20.7598 28.4702V52.2803L21.9998 51.6703L26.3898 49.5002L26.5198 49.7102Z" stroke="#00C159" stroke-linejoin="round"/></svg>
    ),
    title: 'VISION',
    text:
      <p className='text-[15px] pt-8 '>Devenir le partenaire incontournable des institutions financières et des entreprises qui souhaitent optimiser leurs performances grâce au e-paiement</p>
      ,
  },
];

const Card = ({ Icon, title, text }) => {
  return (
    <div
      className="group relative rounded-md border border-gray-200 bg-white p-10 text-center  transition-colors duration-400 hover:border-green-500 hover:bg-green-700 hover:text-white"
    >
      <div className="mx-auto mb-6 flex h-10 w-10 items-center justify-center rounded-full  text-green-600 transition-colors duration-300 group-hover:bg-transparent group-hover:text-white group-hover:border-green-600">
        <Icon className="h-20 w-20" strokeWidth={2.5} />
      </div>
      <h3 className="mb-4 text-2xl font-extrabold tracking-wide text-gray-900 group-hover:text-white">{title}</h3>
      <p className="mx-auto  max-w-xs text-base leading-relaxed text-gray-600 group-hover:text-white">
        {text}
      </p>
    </div>
  );
};

const VMVCards = () => {
  return (
    <section className="w-full px-4 py-12">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 md:grid-cols-3">
        {items.map((item) => (
          <Card key={item.title} Icon={item.icon} title={item.title} text={item.text} />
        ))}
      </div>
    </section>
  );
};

export default VMVCards;


