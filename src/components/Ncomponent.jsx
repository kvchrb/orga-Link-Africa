import { useEffect } from 'react';

export default function Ncomponent() {
  useEffect(() => {
    let scroll = null;

    import('locomotive-scroll').then((locomotiveModule) => {
      document.documentElement.classList.add('is-loaded');
      document.documentElement.classList.remove('is-loading');
      document.documentElement.classList.add('is-ready');

      const scrollContainer = document.querySelector('#js-scroll');
      if (!scrollContainer) return;

      const options = {
        el: scrollContainer,
        smooth: true,
        getSpeed: true,
        getDirection: true,
        smartphone: { smooth: true },
        tablet: { smooth: true },
      };

      scroll = new locomotiveModule.default(options);

      const dynamicBackgrounds = [];
      const dynamicColorElements = [];

      scroll.on('scroll', (instance) => {
        const progress = (360 * instance.scroll.y) / instance.limit.y;
        scroll.el.style.backgroundColor = `hsl(${progress}, 70%, 90%)`;

        dynamicBackgrounds.forEach((obj) => {
          obj.el.style.backgroundColor = `hsl(${progress}, 70%, 90%)`;
        });
        dynamicColorElements.forEach((obj) => {
          obj.el.style.color = `hsl(${progress}, 30%, 30%)`;
        });

        document.documentElement.setAttribute('data-direction', instance.direction);
      });

      scroll.on('call', (value, way, obj) => {
        const targetArray = value === 'dynamicBackground' ? dynamicBackgrounds : dynamicColorElements;
        if (way === 'enter') {
          targetArray.push({ id: obj.id, el: obj.el });
        } else {
          const index = targetArray.findIndex((item) => item.id === obj.id);
          if (index !== -1) targetArray.splice(index, 1);
        }
      });
    });

    return () => {
      if (scroll) scroll.destroy();
    };
  }, []);

  return (
    <div id="js-scroll" data-scroll-container>
      <section className="relative py-20 px-6 md:px-16" data-scroll-section>
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-12 items-start">
          {/* Sticky Text */}
          <div className="md:w-2/5">
            <div
              className="sticky top-32"
              data-scroll
              data-scroll-sticky
              data-scroll-target="#js-scroll"
            >
              <h3 className="text-3xl font-bold mb-4" data-scroll data-scroll-offset="200">
                04. <br />
                Fixed elements
              </h3>
              <p className="text-lg text-gray-800">
                Create slides that stick and untick to the viewport while scrolling through.
              </p>
            </div>
          </div>

          {/* Animated Card */}
          <div className="md:w-3/5">
            <div
              className="rounded-xl shadow-xl h-[400px] flex items-center justify-center transition-all duration-500"
              data-scroll
              data-scroll-call="dynamicBackground"
              data-scroll-repeat
            >
              <div
                id="fixed-target"
                className="text-2xl font-semibold text-gray-700"
              >
                Scroll to see the magic ✨
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}