'use client';
import { ReactLenis } from 'lenis/react';
import { ChevronRight } from 'lucide-react';
export function TheBestSeller() {



  const specs = [
    "Operating System: Paydroid (Android 10 PCI 6 / Android 8.1 PCI 5)",
    "Processors: Cortex A53 + ARM",
    "Memory: 8GB eMMC + 1GB DDR | Option: 16GB + 2GB, MicroSD up to 128GB",
    "Cameras: Rear 5MP + Infrared Front 0.3MP | Option: Professional Scanner+",
    "Display: 5.5\" IPS WXGA 720x1440 Multi-Touch HD",
    "Connectivity: 4G + WiFi (2.4GHz/5GHz) + Bluetooth 4.0/5.0",
    "Battery: 5150mAh | 3.7V",
    "Printer: 40 lines/sec | 40mm roll",
    "SIM/SAM: 1x Micro SIM + 2x PSAM | Alt: 1x Micro SIM + 1x SIM + 1x PSAM",
  ];
  return (
    <ReactLenis root>
      <main>
        <article>
          {/* <section className="text-white  h-screen  w-full bg-slate-950  grid place-content-center sticky top-0">
            <div className="absolute bottom-0 left-0 right-0 top-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:54px_54px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"></div>

            <h1 className="2xl:text-7xl text-6xl px-8 font-semibold text-center tracking-tight leading-[120%]">
              I Know What Exactly you're <br /> Looking For! Scroll Please 👇
            </h1>
          </section> */}

          <section className="bg-neutral-50  grid place-content-center h-screen sticky top-0 rounded-tr-2xl rounded-tl-2xl overflow-hidden">
            {/* <div className="absolute bottom-0 left-0 right-0 top-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:54px_54px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"></div> */}
            <div className="mx-auto max-w-screen-xl px-4 py-8 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:items-center md:gap-8">
                <div>
                  <div className="max-w-lg md:max-w-none">
                    <h2 className="text-2xl font-semibold text-green-950 sm:text-3xl">
                      Lorem ipsum dolor sit amet consectetur adipisicing elit.
                    </h2>

                    <p className="mt-4 text-gray-700">
                      Lorem ipsum dolor sit amet consectetur adipisicing elit. Tenetur doloremque saepe
                      architecto maiores repudiandae amet perferendis repellendus, reprehenderit voluptas
                      sequi.
                    </p>
                  </div>
                </div>

                <div>
                  <img
                    src="https://images.unsplash.com/photo-1731690415686-e68f78e2b5bd?q=80&w=2670&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                    className="rounded"
                    alt=""
                  />
                </div>
              </div>
            </div>
          </section>

          {/* Deuxieme section */}
          <section className="text-black  h-screen  w-full bg-neutral-50  grid place-content-center sticky top-0">
            {/* <div className="absolute bottom-0 left-0 right-0 top-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:54px_54px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"></div> */}
            <div className="mx-auto max-w-screen-xl px-4 py-8 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:items-center md:gap-8">

                <div>
                  <img
                    src="https://images.unsplash.com/photo-1731690415686-e68f78e2b5bd?q=80&w=2670&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                    className="rounded"
                    alt=""
                  />
                </div>



                <div>
                  <div className="max-w-3xl mx-auto px-4 py-10">
                    <h2 className="text-3xl sm:text-4xl font-bold text-green-900 mb-6">
                      PAX A920Pro – Détails techniques
                    </h2>

                    <ul className="space-y-4">
                      {specs.map((item, index) => (
                        <li key={index} className="flex items-start text-gray-800">
                          <ChevronRight className="h-5 w-5 text-green-700 mt-1 mr-3" />
                          <span className="font-medium leading-relaxed">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>


              </div>
            </div>
          </section>
        </article>
      </main>
    </ReactLenis>
  );
}
