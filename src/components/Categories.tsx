import { motion, useInView } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { Link } from "react-router-dom";

const dummyCategories = [
  {
    id: "face-care",
    name: "Face Care",
    productCount: 6,
    imageUrl:
      "https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "cleansers",
    name: "Cleansers & Makeup Removers",
    productCount: 5,
    imageUrl:
      "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "makeup",
    name: "Makeup",
    productCount: 4,
    imageUrl:
      "https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "body-care",
    name: "Body Care",
    productCount: 3,
    imageUrl:
      "https://images.unsplash.com/photo-1611080626919-7cf5a9dbab5b?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "sun-care",
    name: "Sun Care",
    productCount: 2,
    imageUrl:
      "https://images.unsplash.com/photo-1596755389378-c31d21fd1273?auto=format&fit=crop&w=800&q=80",
  },
];

export default function Categories() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const containerVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        staggerChildren: 0.15,
        ease: [0.25, 0.46, 0.45, 0.94] as const,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.9 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: [0.25, 0.46, 0.45, 0.94] as const,
      },
    },
  };

  const cardHoverVariants = {
    rest: { scale: 1, y: 0 },
    hover: {
      scale: 1.05,
      y: -10,
      transition: {
        duration: 0.4,
        ease: [0.25, 0.46, 0.45, 0.94] as const,
      },
    },
  };

  const overlayVariants = {
    rest: { opacity: 0.4 },
    hover: { opacity: 0.6 },
  };

  const contentVariants = {
    rest: { y: 20, opacity: 0.8 },
    hover: { y: 0, opacity: 1 },
  };

  return (
    <section className="py-8 bg-gradient-to-br from-white via-white to-white dark:from-dark-surface dark:via-dark-surface dark:to-dark-elevated relative overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-amber-100 to-purple-100 dark:from-amber-900/20 dark:to-purple-900/20 rounded-full opacity-50"
          animate={{ scale: [1, 1.2, 1], rotate: [0, 180, 360] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        />
        <motion.div
          className="absolute -bottom-40 -left-40 w-96 h-96 bg-gradient-to-br from-pink-100 to-rose-100 dark:from-pink-900/20 dark:to-rose-900/20 rounded-full opacity-30"
          animate={{ scale: [1.2, 1, 1.2], rotate: [360, 180, 0] }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        />
      </div>

      <div
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10"
        ref={ref}
      >
        {/* Categories Heading - Top Left */}
        <div className="mb-8">
          <h2 className="text-lg font-normal md:text-2xl text-gray-900 dark:text-white">
            Categories
          </h2>
        </div>

        {/* Categories Slider */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <Swiper
            modules={[Pagination, Autoplay]}
            spaceBetween={20}
            slidesPerView={3}
            breakpoints={{
              640: { slidesPerView: 4 },
              768: { slidesPerView: 5 },
              1024: { slidesPerView: 6 },
              1280: { slidesPerView: 7 },
            }}
            autoplay={{ delay: 4000, disableOnInteraction: false }}
            loop={true}
            className="mySwiper"
          >
            {dummyCategories.map((cat, index) => (
              <SwiperSlide key={cat.id}>
                <motion.div variants={itemVariants} custom={index}>
                  <motion.div
                    variants={cardHoverVariants}
                    initial="rest"
                    whileHover="hover"
                    whileTap={{ scale: 0.98 }}
                    className="relative rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-shadow duration-500 cursor-pointer group bg-white dark:bg-dark-elevated"
                  >
                    <Link to={`/category/${cat.id}`} className="block">
                      {/* Image */}
                      <div className="aspect-square overflow-hidden">
                        <motion.img
                          src={cat.imageUrl}
                          alt={cat.name}
                          className="w-full h-full object-cover"
                          whileHover={{ scale: 1.1 }}
                          transition={{ duration: 0.6 }}
                        />
                      </div>

                      {/* Gradient Overlay */}
                      <motion.div
                        variants={overlayVariants}
                        className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"
                      />

                      {/* Content Overlay */}
                      <motion.div
                        variants={contentVariants}
                        className="absolute bottom-0 left-0 right-0 p-6 text-white bg-black/15 h-[100%] w-full"
                      >
                        <h3 className="text-xl md:text-2xl font-bold mb-1 text-white">
                          {cat.name}
                        </h3>
                        <p className="text-white/80 text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                          {cat.productCount} products
                        </p>

                        {/* Arrow */}
                        <motion.div
                          className="mt-4 flex items-center justify-end"
                          whileHover={{ x: 8 }}
                        >
                          <ArrowRight className="w-5 h-5" />
                        </motion.div>
                      </motion.div>
                    </Link>
                  </motion.div>
                </motion.div>
              </SwiperSlide>
            ))}
          </Swiper>
        </motion.div>

        {/* Optional CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="text-center mt-12"
        >
          <Link to="/categories">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center space-x-3 px-8 py-3 md:py-4 bg-gradient-to-r from-amber-500 to-amber-600 text-white font-bold rounded-full shadow-lg"
            >
              <span>View All Categories</span>
              <ArrowRight className="w-5 h-5" />
            </motion.button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
