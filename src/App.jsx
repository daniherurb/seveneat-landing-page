import "./App.css";
import { useState, useEffect } from "react";
import logo from "./assets/logo.png";
import shotMealsEn from "./assets/screenshots/en/meals.webp";
import shotWeeklyPlanEn from "./assets/screenshots/en/weekly-plan.webp";
import shotDailyNumbersEn from "./assets/screenshots/en/daily-numbers.webp";
import shotShoppingListEn from "./assets/screenshots/en/shopping-list.webp";
import shotAddMealsEn from "./assets/screenshots/en/add-meals.webp";
import shotStatsEn from "./assets/screenshots/en/stats.webp";
import shotMealsEs from "./assets/screenshots/es/meals.webp";
import shotWeeklyPlanEs from "./assets/screenshots/es/weekly-plan.webp";
import shotDailyNumbersEs from "./assets/screenshots/es/daily-numbers.webp";
import shotShoppingListEs from "./assets/screenshots/es/shopping-list.webp";
import shotAddMealsEs from "./assets/screenshots/es/add-meals.webp";
import shotStatsEs from "./assets/screenshots/es/stats.webp";

const PLAY_STORE_URL =
  "https://play.google.com/store/apps/details?id=com.gonzalinux.seveneat";
const APP_STORE_URL = "https://apps.apple.com/app/seveneat/id6745104667";

// Store screenshots in both languages (from the Google Play listing).
const screenshots = [
  { srcEn: shotAddMealsEn, srcEs: shotAddMealsEs, en: "Add meals with your voice, text or a photo", es: "Añade comidas con tu voz, texto o una foto" },
  { srcEn: shotWeeklyPlanEn, srcEs: shotWeeklyPlanEs, en: "Your weekly meal plan", es: "Tu plan semanal de comidas" },
  { srcEn: shotShoppingListEn, srcEs: shotShoppingListEs, en: "Automatic shopping list", es: "Lista de la compra automática" },
  { srcEn: shotMealsEn, srcEs: shotMealsEs, en: "Your personal meal library", es: "Tu biblioteca personal de comidas" },
  { srcEn: shotDailyNumbersEn, srcEs: shotDailyNumbersEs, en: "Daily calories and protein", es: "Calorías y proteínas diarias" },
  { srcEn: shotStatsEn, srcEs: shotStatsEs, en: "Progress statistics", es: "Estadísticas de progreso" },
];
import {
  MdKeyboardVoice,
  MdDesignServices,
  MdOutlineEmail,
} from "react-icons/md";
import { GiHamburgerMenu } from "react-icons/gi";
import {
  IoCalendar,
  IoCartOutline,
  IoHomeOutline,
  IoBookOutline,
  IoSettingsOutline,
  IoCameraOutline,
} from "react-icons/io5";
import { TbInputAi } from "react-icons/tb";
import { FaBowlFood, FaRobot, FaClipboardCheck } from "react-icons/fa6";
import { FaShoppingCart, FaCheck, FaGooglePlay, FaApple } from "react-icons/fa";
import { RiHealthBookFill } from "react-icons/ri";
import { IoIosInfinite } from "react-icons/io";
import { AiOutlineFieldTime } from "react-icons/ai";
import { LuBrainCircuit, LuClipboardPlus } from "react-icons/lu";

// Each language has its own URL ("/" English, "/es" Spanish) so that the HTML
// metadata always matches the content. `language` is true for Spanish.
function App({ language = false }) {
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(false);
  const [email, setEmail] = useState("");
  const [notification, setNotification] = useState(null);

  const showNotification = (message, type) => {
    setNotification({ message, type });
    setTimeout(() => {
      setNotification(null);
    }, 5000);
  };

  const joinWaitlist = async () => {
    try {
      const response = await fetch("/emailwaitlist", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          locale: language ? "es" : "en",
          email: email,
        }),
      });
      const data = await response.json();

      if (response.status === 201 || (response.ok && data.success)) {
        showNotification(
          language
            ? "¡Correo añadido!"
            : "Email added!",
          "success",
        );
        setEmail("");
      } else if (response.status === 409) {
        // Email already exists
        showNotification(
          language
            ? "Este correo ya estaba registrado"
            : "This email was already registered",
          "error",
        );
      } else if (response.status === 400) {
        // Invalid email format
        showNotification(
          language ? "Formato de correo inválido" : "Invalid email format",
          "error",
        );
      } else {
        // Generic error
        showNotification(
          language
            ? "Error al añadir el correo. Por favor, inténtalo de nuevo."
            : "Error adding email. Please try again.",
          "error",
        );
      }
      return data;
    } catch (error) {
      console.error("Error joining waitlist:", error);
      showNotification(
        language
          ? "Error al conectar con el servidor. Por favor, inténtalo de nuevo."
          : "Error connecting to server. Please try again.",
        "error",
      );
    }
  };

  const handleChange = (e) => {
    setEmail(e.target.value);
  };

  const switchMode = () => {
    setDark(!dark);
  };

  const homeUrl = language ? "/es" : "/";

  // The backend redirects Spanish browsers from "/" to "/es"; this cookie tells
  // it to respect an explicit choice instead.
  const rememberLanguage = () => {
    document.cookie = `language=${language ? "en" : "es"}; path=/; max-age=31536000; samesite=lax`;
  };

  useEffect(() => {
    const storedDark = localStorage.getItem("darkMode");

    if (storedDark === "true") {
      setDark(true);
    }
  }, []);

  useEffect(() => {
    if (dark) {
      localStorage.setItem("darkMode", "true");
    } else {
      localStorage.removeItem("darkMode");
    }
  }, [dark]);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 765px)");

    const handleChange = (e) => {
      if (e.matches) {
        setOpen(false);
      }
    };

    handleChange(mediaQuery);
    mediaQuery.addEventListener("change", handleChange);
    return () => {
      mediaQuery.removeEventListener("change", handleChange);
    };
  }, []);

  const toggleMenu = () => setOpen(!open);

  return (
    <div
      className={`${dark ? "dark" : ""} flex flex-col justify-center w-full overflow-x-hidden dark:bg-(--background-dark-green)`}
    >
      {notification && (
        <div
          className={`fixed top-24 right-4 md:right-8 z-50 p-4 rounded-lg shadow-lg transform transition-all duration-300 ease-in-out ${
            notification.type === "success"
              ? "bg-green-500 text-white"
              : "bg-red-500 text-white"
          } animate-slide-in`}
        >
          <div className="flex items-center gap-3">
            {notification.type === "success" ? (
              <FaCheck className="text-xl" />
            ) : (
              <span className="text-xl font-bold">⚠</span>
            )}
            <p className="font-medium">{notification.message}</p>
            <button
              onClick={() => setNotification(null)}
              className="ml-2 text-white hover:text-gray-200 transition-colors"
              aria-label="Close notification"
            >
              <span className="text-xl font-bold">✕</span>
            </button>
          </div>
        </div>
      )}
      <header className="fixed top-0 left-0 right-0 flex flex-row items-center justify-between w-full h-20 bg-white dark:bg-(--dark-green) shadow-md z-10">
        <a href={homeUrl} className="flex flex-row h-full items-center m-2 gap-2">
          <img
            src={logo}
            alt="Seveneat Logo"
            width={64}
            height={64}
            className="w-auto h-8/10 aspect-square"
          />
          <p className="text-2xl font-bold text-(--red)">Seveneat</p>
        </a>
        <GiHamburgerMenu
          className={`text-2xl text-(--red) mt-1 mr-8 transform transition duration-400 select-none ${open ? "-rotate-90" : ""} hover: cursor-pointer md:hidden`}
          onClick={toggleMenu}
          aria-label={
            language ? "Abrir menú" : "Open menu"
          }
          aria-expanded={open}
          role="button"
          tabIndex={0}
        />
        <div className="hidden md:flex flex-row gap-4 items-center mr-8">
          <a
            href="#download"
            className="inline-block text-center p-3 bg-(--red) border-2 border-(--red) rounded-md text-(--white) font-bold button-animate dark:bg-(--green) dark:border-(--green)"
          >
            {language ? "Descargar app" : "Get the app"}
          </a>
          <a
            href="#learn-more"
            className="inline-block text-center p-3 border-2 border-(--red) rounded-md text-(--red) button-animate dark:border-(--green) dark:text-(--green)"
          >
            {language ? "Conocer más" : "Learn more"}
          </a>
          <a
            href={language ? "/" : "/es"}
            hrefLang={language ? "en" : "es"}
            className="text-(--red) text-md dark:text-(--green) language font-bold"
            onClick={rememberLanguage}
            aria-label={
              language
                ? "EN: cambiar idioma a inglés"
                : "ES: switch language to Spanish"
            }
            >
            {language ? "EN" : "ES"}
          </a>
          <label className="relative inline-flex items-center cursor-pointer">
            <input
              className="sr-only peer"
              type="checkbox"
              checked={dark}
              onChange={switchMode}
              aria-label={
                language
                  ? dark
                    ? "Cambiar a modo claro"
                    : "Cambiar a modo oscuro"
                  : dark
                    ? "Switch to light mode"
                    : "Switch to dark mode"
              }
            />
            <div className="w-20 h-10 rounded-full bg-gradient-to-r from-(--red) to-(--dark-red) peer-checked:from-(--background-dark-green) peer-checked:to-(--green) transition-all duration-500 after:content-['☀️'] after:absolute after:top-1 after:left-1 after:bg-white after:rounded-full after:h-8 after:w-8 after:flex after:items-center after:justify-center after:transition-all after:duration-500 peer-checked:after:translate-x-10 peer-checked:after:content-['🌙'] after:shadow-md after:text-lg"></div>
          </label>
        </div>
      </header>
      {open && (
        <div className="min-w-50 fixed flex flex-col items-center p-3 right-2 top-21 bg-white rounded-md mr-3 mt-3 gap-2 shadow-lg md:hidden z-13 dark:bg-(--dark-green) dark:border-(--green) dark:border-3">
          <a
            href="#download"
            className="block text-center w-full p-3 bg-(--red) border-2 border-(--red) rounded-md text-(--white) font-bold button-animate dark:bg-(--green) dark:border-(--green)"
          >
            {language ? "Descargar app" : "Get the app"}
          </a>
          <a
            href="#learn-more"
            className="block text-center w-full p-3 bg-(--white) border-2 border-(--red) rounded-md text-(--red) font-bold button-animate dark:bg-(--dark-green) dark:border-(--green) dark:text-(--green)"
          >
            {language ? "Conocer más" : "Learn more"}
          </a>
          <div className="flex flex-row align-center justify-between w-9/10 items-center mt-2">
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                className="sr-only peer"
                type="checkbox"
                checked={dark}
                onChange={switchMode}
                aria-label={
                  language
                    ? dark
                      ? "Cambiar a modo claro"
                      : "Cambiar a modo oscuro"
                    : dark
                      ? "Switch to light mode"
                      : "Switch to dark mode"
                }
              />
              <div className="w-20 h-10 rounded-full bg-gradient-to-r from-(--red) to-(--dark-red) peer-checked:from-(--background-dark-green) peer-checked:to-(--green) transition-all duration-500 after:content-['☀️'] after:absolute after:top-1 after:left-1 after:bg-white after:rounded-full after:h-8 after:w-8 after:flex after:items-center after:justify-center after:transition-all after:duration-500 peer-checked:after:translate-x-10 peer-checked:after:content-['🌙'] after:shadow-md after:text-lg"></div>
            </label>
            <a
              href={language ? "/" : "/es"}
              hrefLang={language ? "en" : "es"}
              className="text-(--red) text-md dark:text-(--green) language font-bold"
              onClick={rememberLanguage}
              aria-label={
                language
                  ? "EN: cambiar idioma a inglés"
                  : "ES: switch language to Spanish"
              }
              >
              {language ? "EN" : "ES"}
            </a>
          </div>
        </div>
      )}
      <main className="flex flex-col w-full">
        <div className="grid md:grid-cols-2 items-center max-w-7xl self-center p-5 pt-27 gap-6">
          <div className="flex flex-col w-fit gap-6 bg-gradient-to-r from-green-600 via-red-400 to-red-700 bg-clip-text">
            <h1 className="text-5xl md:text-6xl font-bold text-(--dark-green) text-center md:text-start h-fit w-fit dark:text-white">
              {language
                ? "¿Es difícil saber qué vas a comer?"
                : "Is it hard to know what to eat?"}
              <span className="block text-transparent leading-none">
                {language ? "Esta es la solución." : "This is the answer."}
              </span>
            </h1>
            <div className="text-lg md:text-xl text-gray-500 text-center md:text-start fadeInFromUp md:fadeInFromLeft dark:text-white">
              {language
                ? "Ya sabes lo que sueles comer, pero a veces es complicado elegir y recordar cada una de esas comidas. Seveneat te permite registrar tus comidas del día a día y genera planes adaptados a ti."
                : "You know what you usually eat, but sometimes it is hard to choose or even remember some of those meals. Seveneat allows you to register your day-to-day meals and it generates plans adapted to you."}
            </div>
            <div className="flex flex-row gap-3 justify-center md:justify-start fadeInFromUp md:fadeInFromLeft">
              <a
                href="#download"
                className="inline-block text-center p-4 bg-(--red) border-2 border-(--red) rounded-md text-(--white) font-bold text-lg button-animate"
              >
                {language ? "Descargar app" : "Get the app"}
              </a>
              <a
                href="#learn-more"
                className="inline-block text-center p-4 border-2 border-(--red) rounded-md text-(--red) text-lg button-animate"
              >
                {language ? "Conocer más" : "Learn more"}
              </a>
            </div>
          </div>
          <div className="flex items-center justify-center fadeInFromDown md:fadeInFromRight">
            <img
              src={language ? shotWeeklyPlanEs : shotWeeklyPlanEn}
              alt={language ? "Plan semanal en la app Seveneat" : "Weekly plan in the Seveneat app"}
              width={720}
              height={1280}
              className="w-72 md:w-80 h-auto m-4 rounded-[32px] shadow-[0_20px_40px_-10px_rgba(0,0,0,0.4)]"
            />
          </div>
        </div>
        <div className="flex flex-col h-fit items-center text-center mt-16 mb-10 p-5">
          <h2 className="text-2xl md:text-3xl font-bold text-(--dark-green) w-9/10 max-w-4xl dark:text-white">
            {language
              ? "¿Cansado de recetas que nunca harás? Organiza las que ya haces."
              : "Tired of recipes you'll never make? Organize the ones you already do."}
          </h2>
          <div className="flex flex-row gap-5 overflow-x-auto snap-x snap-mandatory w-full max-w-7xl mt-10 px-2 pb-4">
            {screenshots.map((shot) => (
              <img
                key={shot.en}
                src={language ? shot.srcEs : shot.srcEn}
                alt={language ? shot.es : shot.en}
                width={720}
                height={1280}
                loading="lazy"
                className="w-52 md:w-60 h-auto shrink-0 snap-center rounded-3xl shadow-lg"
              />
            ))}
          </div>
        </div>
        <div className="flex flex-col bg-(--background-dark-green) h-fit items-center text-center mt-10 pb-8 dark:bg-(--dark-green)">
          <h2
            id="learn-more"
            className="scroll-mt-40 mt-13 text-3xl font-bold md:text-4xl w-9/10 text-white"
          >
            {language
              ? "Pero, ¿por qué Seveneat y no una de las otras apps de planificación de comidas?"
              : "But, why Seveneat and not one of the other meal planning apps?"}
          </h2>
          <div className="mt-5 text-md md:text-lg w-9/10 text-white">
            {language
              ? "Porque aquí mandas tú:"
              : "Because you are the boss here:"}
          </div>
          <div className="grid md:grid-cols-2 h-fit gap-4 items-center mt-7 w-9/10 justify-between max-w-330">
            <div className="h-full w-full flex flex-col items-start border-1 bg-white min-w-40 p-5 rounded-2xl gap-4 dark:bg-(--background-dark-green) dark:border-(--background-dark-green)">
              <FaBowlFood className="text-(--red) text-5xl drop-shadow-lg z-0"></FaBowlFood>
              <div className="bg-gray-100 w-full h-[2px] rounded-4xl" />
              <h3 className="text-(--dark-green) text-xl font-bold dark:text-white">
                {language
                  ? "Tu Biblioteca Personal de Comidas"
                  : "Your Personal Meal Library"}
              </h3>
              <div className="text-(--grey) text-md text-start">
                {language
                  ? "Si tuvieras que registrar las comidas una por una incluyendo todos sus ingredientes tardarías siglos. Aquí lo hacemos fácil:"
                  : "If you had to register all the meals one by one including every ingredient... It might take centuries. So we make it easy:"}
              </div>
              <div
                className={
                  "flex flex-col self-start text-start text-md ml-2 gap-2.5"
                }
              >
                <div className="flex flex-row items-start gap-2 text-gray-600 dark:text-white">
                  <MdKeyboardVoice
                    className={"mt-0.5 min-w-5 min-h-5 text-(--red)"}
                  ></MdKeyboardVoice>
                  {language ? "Usa tu voz para describir el plato" : "Say the name or a description out loud"}
                </div>
                <div className="flex flex-row items-start gap-2 text-gray-600 dark:text-white">
                  <IoCameraOutline
                    className={"mt-0.5 min-w-5 min-h-5 text-(--red)"}
                  ></IoCameraOutline>
                  {language ? "Saca una foto del plato" : "Snap a photo of the meal"}
                </div>
                <div className="flex flex-row items-start gap-2 text-gray-600 dark:text-white">
                  <TbInputAi
                    className={"mt-0.5 min-w-5 min-h-5 text-(--red)"}
                  ></TbInputAi>
                  {language ? "Escribe el nombre o una descripción del plato" : "Type the name or a description of the meal"}
                </div>
              </div>
            </div>
            <div className="flex flex-col w-full items-start border-1 bg-white min-w-40 p-5 rounded-2xl gap-4 h-full dark:bg-(--background-dark-green) dark:border-(--background-dark-green)">
              <FaRobot className="text-(--red) text-5xl drop-shadow-lg z-0"></FaRobot>
              <div className="bg-gray-100 w-full h-[2px] rounded-4xl" />
              <h3 className="text-(--dark-green) text-xl font-bold dark:text-white">
                {language
                  ? "Planes Semanales Inteligentes"
                  : "Smart Weekly Plans"}
              </h3>
              <div className="text-(--grey) text-md text-start">
                {language
                  ? "Aprende qué te gusta comer y cuándo. Cada cambio se registra en el algoritmo para mejorar la próxima planificación."
                  : "Learns what you like to eat and when. Each change is registered in the algorithm to improve the next planning."}
              </div>
              <div
                className={
                  "flex flex-col self-start text-start text-md ml-2 gap-2.5"
                }
              >
                <div className="flex flex-row items-start gap-2 text-gray-600 dark:text-white">
                  <FaCheck
                    className={"mt-1.5 min-w-4 min-h-4 text-(--red)"}
                  ></FaCheck>
                  {language
                    ? "Si sueles quitar una comida, te la sugerirá menos."
                    : "If you usually remove a meal, it will suggest it less."}
                </div>
                <div className="flex flex-row items-start gap-2 text-gray-600 dark:text-white">
                  <FaCheck
                    className={"mt-1.5 min-w-4 min-h-4 text-(--red)"}
                  ></FaCheck>
                  {language
                    ? "Si una comida es saludable, te será recomendada a menudo."
                    : "If a meal is healthy, it will be suggested more often."}
                </div>
                <div className="flex flex-row items-start gap-2 text-gray-600 dark:text-white">
                  <FaCheck
                    className={"mt-1.5 min-w-4 min-h-4 text-(--red)"}
                  ></FaCheck>
                  {language
                    ? "Si tienes una nueva comida favorita, no faltará en tu plan."
                    : "If you have a new favourite meal, you will not miss it in your plan."}
                </div>
              </div>
            </div>
            <div className="flex flex-col w-full items-start border-1 bg-white min-w-40 p-5 rounded-2xl gap-4 h-full dark:bg-(--background-dark-green) dark:border-(--background-dark-green)">
              <FaShoppingCart className="text-(--red) text-5xl drop-shadow-lg z-0"></FaShoppingCart>
              <div className="bg-gray-100 w-full h-[2px] rounded-4xl" />
              <h3 className="text-(--dark-green) text-xl font-bold dark:text-white">
                {language
                  ? "Lista de la Compra Automática"
                  : "Automatic Shopping List"}
              </h3>
              <div className="text-(--grey) text-md text-start">
                {language
                  ? "Una vez que tu plan semanal esté listo, obtendrás una lista de compra completa con todos los ingredientes necesarios para la semana. Nos guardamos lo que tienes en la despensa para que solo compres lo que necesites."
                  : "Once your weekly plan is ready, get a comprehensive shopping list with all ingredients needed for the week. We store everything you have in your pantry so that you only buy what you really need."}
              </div>
              <div
                className={
                  "flex flex-col self-start text-start text-md ml-2 gap-2.5"
                }
              >
                <div className="flex flex-row items-start gap-2 text-gray-600 dark:text-white">
                  <FaCheck
                    className={"mt-1.5 min-w-4 min-h-4 text-(--red)"}
                  ></FaCheck>
                  {language
                    ? "Registra los ingredientes que ya tienes con una foto."
                    : "Register the ingredients you already have with a photo."}
                </div>
                <div className="flex flex-row items-start gap-2 text-gray-600 dark:text-white">
                  <FaCheck
                    className={"mt-1.5 min-w-4 min-h-4 text-(--red)"}
                  ></FaCheck>
                  {language
                    ? "La lista de la compra solo tendrá lo que te falta para tu plan."
                    : "The shopping list will only have what you need for your plan."}
                </div>
                <div className="flex flex-row items-start gap-2 text-gray-600 dark:text-white">
                  <FaCheck
                    className={"mt-1.5 min-w-4 min-h-4 text-(--red)"}
                  ></FaCheck>
                  {language
                    ? "Con una foto del ticket se tacharán los ingredientes de la lista."
                    : "With a photo of the receipt the ingredients will be crossed out."}
                </div>
              </div>
            </div>
            <div className="flex flex-col w-full items-start border-1 bg-white min-w-40 p-5 rounded-2xl gap-4 h-full dark:bg-(--background-dark-green) dark:border-(--background-dark-green)">
              <RiHealthBookFill className="text-(--red) text-5xl drop-shadow-lg z-0"></RiHealthBookFill>
              <div className="bg-gray-100 w-full h-[2px] rounded-4xl" />
              <h3 className="text-(--dark-green) text-xl font-bold dark:text-white">
                {language ? "Inteligencia Nutricional" : "Nutrition Intelligence"}
              </h3>
              <div className="text-(--grey) text-md text-start">
                {language
                  ? "Rastrea calorías e ingesta de proteínas sin esfuerzo. Califica tus comidas por sabor y salud, así ajustaremos tus planes."
                  : "Track calories and protein intake effortlessly. Rate your meals for taste and healthiness, and we will adjust your plans accordingly."}
              </div>
              <div
                className={
                  "flex flex-col self-start text-start text-md ml-2 gap-2.5"
                }
              >
                <div className="flex flex-row items-start gap-2 text-gray-600 dark:text-white">
                  <FaCheck
                    className={"mt-1.5 min-w-4 min-h-4 text-(--red)"}
                  ></FaCheck>
                  {language
                    ? "Seguimiento diario de calorías y proteínas."
                    : "Daily calorie and protein tracking."}
                </div>
                <div className="flex flex-row items-start gap-2 text-gray-600 dark:text-white">
                  <FaCheck
                    className={"mt-1.5 min-w-4 min-h-4 text-(--red)"}
                  ></FaCheck>
                  {language
                    ? "Podrás establecer tus propios objetivos nutritivos."
                    : "You will be able to set your own nutrition goals."}
                </div>
                <div className="flex flex-row items-start gap-2 text-gray-600 dark:text-white">
                  <FaCheck
                    className={"mt-1.5 min-w-4 min-h-4 text-(--red)"}
                  ></FaCheck>
                  {language
                    ? "Tendrás estadísticas diarias y mensuales."
                    : "You will have monthly and daily statistics."}
                </div>
              </div>
            </div>
          </div>
          <div
            className={
              "flex flex-col p-1.5 h-fit w-9/10 rounded-2xl self-center items-center bg-gray-100 m-5 max-w-330 card"
            }
          >
            <div
              className={
                "flex flex-col w-full h-fit items-center p-7 self-center rounded-2xl bg-gradient-to-r from-green-500 to-red-500 backdrop-blur-md"
              }
            >
              <h2 className="text-3xl font-bold md:text-4xl w-9/10 text-(--white) text-center flex items-center justify-center gap-3">
                <span>Seveneat</span>
                <span className="inline-flex items-center bg-white px-2 py-1 rounded-xl shadow-lg">
                  <span className="inline-flex items-center justify-center bg-(--red) dark:bg-[#FF6E5B] text-white font-bold rounded-full w-6 h-6 text-lg leading-none">
                    +
                  </span>
                  <span className="text-(--red) dark:text-[#FF6E5B] font-bold text-lg ml-1">
                    Plus
                  </span>
                </span>
              </h2>
              <div className="mt-5 text-md md:text-lg w-9/10 text-white text-center">
                {language
                  ? "Si los límites de la versión gratuita se te quedan cortos o si quieres más opciones:"
                  : "If the free limits are too short for you or if you want more features:"}
              </div>
              <div
                className={
                  "grid grid-cols-2 md:grid-cols-4 w-9/10 mt-10 max-w-300 gap-10 h-fit gap-x-0 md:gap-x-10"
                }
              >
                <div className={"flex flex-col h-full items-center gap-2"}>
                  <IoIosInfinite
                    className={
                      "text-7xl md:text-8xl aspect-square text-white drop-shadow-md"
                    }
                  ></IoIosInfinite>
                  <div
                    className={
                      "text-md md:text-lg text-center text-white drop-shadow-xl"
                    }
                  >
                    {language ? "Uso ilimitado de IA" : "Unlimited AI use"}
                  </div>
                </div>
                <div className={"flex flex-col h-full items-center gap-2"}>
                  <LuClipboardPlus
                    className={
                      "text-7xl md:text-8xl aspect-square text-white drop-shadow-md"
                    }
                  ></LuClipboardPlus>
                  <div
                    className={
                      "text-md md:text-lg text-center text-white drop-shadow-xl"
                    }
                  >
                    {language ? "Más opciones para planes" : "More planning options"}
                  </div>
                </div>
                <div className={"flex flex-col h-full items-center gap-2"}>
                  <LuBrainCircuit
                    className={
                      "text-6xl md:text-8xl aspect-square text-white drop-shadow-md"
                    }
                  ></LuBrainCircuit>
                  <div
                    className={
                      "text-md md:text-lg text-center text-white drop-shadow-xl"
                    }
                  >
                    {language ? "Mejor modelo de IA" : "Better AI model"}
                  </div>
                </div>
                <div className={"flex flex-col h-full items-center gap-2"}>
                  <AiOutlineFieldTime
                    className={
                      "text-6xl md:text-8xl aspect-square text-white drop-shadow-md"
                    }
                  ></AiOutlineFieldTime>
                  <div
                    className={
                      "text-md md:text-lg text-center text-white drop-shadow-xl"
                    }
                  >
                    {language
                      ? "Acceso anticipado a nuevas funciones"
                      : "Early access to new features"}
                  </div>
                </div>
              </div>
              <div className={"flex flex-col h-fit mt-10"}>
                <div className={"flex flex-row items-end"}>
                  <div className="w-9/10 text-center text-5xl font-bold text-white drop-shadow-xl">
                    $3.99
                  </div>
                  <div className={"text-white"}>{language ? "/mes" : "/mo"}</div>
                </div>
                <div className={"flex flex-row items-center justify-center mt-2"}>
                  <div className="text-s text-white">
                    {language ? "$37.99/año" : "$37.99/year"}
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div
            className={
              "flex flex-col justify-center self-center items-center gap-2"
            }
          >
            <h2 className="flex flex-col mt-5 text-3xl font-bold md:text-4xl w-9/10 text-(--white) justify-center items-center gap-2">
              <MdDesignServices
                className={"mt-1 text-5xl text-(--red)"}
              ></MdDesignServices>
              {language
                ? "Y estamos trabajando en muchas más funciones..."
                : "And we are working on many more features..."}
            </h2>
            <div className="mt-5 text-md md:text-lg w-9/10 text-white">
              {language
                ? "Trabajamos constantemente en nuevas funciones emocionantes para hacer tu planificación de comidas aún mejor. ¡Sé el primero en probarlas!"
                : "We're constantly working on exciting new features to make your meal planning even better. Be the first to try them!"}
            </div>
            <div className="grid md:grid-cols-[auto_auto_auto] mt-5 mb-3 gap-8 w-fit place-items-center justify-between">
              <div className="flex flex-row w-fit gap-2 text-white items-center">
                <FaClipboardCheck className="text-xl text-(--red)" />
                {language
                  ? "Importar comidas de recetas de tus redes sociales"
                  : "Import meals from social media recipes"}
              </div>
              <div className="flex flex-row w-fit gap-2 text-white items-center">
                <FaClipboardCheck className="text-xl text-(--red)" />
                {language
                  ? "Interfaz de chat para que puedas hablar con tu plan"
                  : "Chat interface to talk with your plan"}
              </div>
              <div className="flex flex-row w-fit gap-2 text-white items-center">
                <FaClipboardCheck className="text-xl text-(--red)" />
                {language
                  ? "Compartir comidas y estadísticas con tus amigos y familia"
                  : "Share meals and stats with your friends and family"}
              </div>
            </div>
          </div>
        </div>
        <div className="flex flex-col h-fit items-center text-center pb-14">
          <h2 className="mt-13 text-3xl font-bold md:text-4xl w-9/10 text-(--dark-green) dark:text-white">
            {language ? "¿Cómo funciona?" : "How does it work?"}
          </h2>
          <div className="mt-5 text-md md:text-lg w-9/10 text-(--dark-green) dark:text-white">
            {language
              ? "Con estos tres simples pasos generar planes será un paseo."
              : "With these three simple steps, generating plans will be a breeze."}
          </div>
          <div className="grid md:grid-cols-3 w-9/10 mt-10 gap-15 md:gap-3">
            <div className={"flex flex-col items-center gap-5 h-auto"}>
              <div
                className={
                  "bg-(--green) w-fit aspect-square rounded-full text-2xl p-4 font-bold text-white drop-shadow-lg dark:text-white"
                }
              >
                1
              </div>
              <h3
                className={
                  "text-(--dark-green) text-center text-2xl font-bold dark:text-white"
                }
              >
                {language
                  ? "Añade tus Comidas Habituales"
                  : "Add Your Usual Meals"}
              </h3>
              <div
                className={
                  "text-(--dark-green) text-center text-md w-8/10 dark:text-white"
                }
              >
                {language
                  ? "Comienza registrando tus comidas haciéndoles una foto o escribiendo su nombre. Cuantas más añadas, mejores serán los planes."
                  : "Start by adding your meals by taking a photo or writing their name. The more you add, the better the plans you will get."}
              </div>
            </div>
            <div className={"flex flex-col items-center gap-5 h-auto"}>
              <div
                className={
                  "bg-(--green) w-fit aspect-square rounded-full text-2xl p-4 font-bold text-white drop-shadow-lg dark:text-white"
                }
              >
                2
              </div>
              <h3
                className={
                  "text-(--dark-green) text-center text-2xl font-bold dark:text-white"
                }
              >
                {language ? "Personaliza tus preferencias" : "Customize your preferences"}
              </h3>
              <div
                className={
                  "text-(--dark-green) text-center text-md w-8/10 dark:text-white"
                }
              >
                {language
                  ? "Elige qué valoras a la hora de generar un plan: Variedad, Gustos o Salud. Ajusta tus horarios de comida."
                  : "Choose what you value when generating a plan: Variety, Preferences or Healthiness. Adjust your meal schedules."}
              </div>
            </div>
            <div className={"flex flex-col items-center gap-5 h-auto"}>
              <div
                className={
                  "bg-(--green) w-fit aspect-square rounded-full text-2xl p-4 font-bold text-white drop-shadow-lg dark:text-white"
                }
              >
                3
              </div>
              <h3
                className={
                  "text-(--dark-green) text-center text-2xl font-bold dark:text-white"
                }
              >
                {language ? "Genera tu Plan Semanal" : "Generate your Weekly Plan"}
              </h3>
              <div
                className={
                  "text-(--dark-green) text-center text-md w-8/10 dark:text-white"
                }
              >
                {language
                  ? "Tus comidas planificadas en el desayuno, comida, merienda y cena. Modifícalo según necesites y aprovecha la lista de la compra automática."
                  : "Your meals planned for breakfast, lunch, snack and dinner. Modify it for your needs, and take advantage of the automatic shopping list."}
              </div>
            </div>
          </div>
        </div>
        <div className="flex flex-col h-fit items-center text-center pt-15 pb-15 p-5">
          <h2 className="text-3xl md:text-4xl font-bold text-(--dark-green) w-9/10 max-w-7xl dark:text-white mb-8">
            {language ? "¿Seveneat es para ti?" : "Is Seveneat for you?"}
          </h2>
          <div className="grid md:grid-cols-3 w-9/10 max-w-7xl gap-8 mt-8">
            <div className="flex flex-col items-center text-center gap-4 p-6 bg-white dark:bg-(--background-dark-green) rounded-2xl shadow-lg">
              <FaBowlFood className="text-(--red) text-5xl" />
              <h3 className="text-(--dark-green) text-xl font-bold dark:text-white">
                {language ? "Ya sabes cocinar" : "You already know how to cook"}
              </h3>
              <div className="text-(--grey) text-md">
                {language
                  ? "Ya tienes una lista de comidas que sueles hacer, pero te es difícil recordarlas y elegir entre todas ellas. Déjaselo a Seveneat."
                  : "You already have a list of meals you usually make, but it is hard to remember them or to choose between them. Leave it to Seveneat."}
              </div>
            </div>
            <div className="flex flex-col items-center text-center gap-4 p-6 bg-white dark:bg-(--background-dark-green) rounded-2xl shadow-lg">
              <IoHomeOutline className="text-(--red) text-5xl" />
              <h3 className="text-(--dark-green) text-xl font-bold dark:text-white">
                {language ? "Cocinas para varias personas" : "You cook for multiple people"}
              </h3>
              <div className="text-(--grey) text-md">
                {language
                  ? "A tu hijo no le gustan los pimientos. Tu pareja es intolerante a la lactosa. Tú odias el pescado. Eso queda registrado y aplicado cada semana. Tus planes, tus reglas."
                  : "Your kid hates peppers. Your partner is lactose intolerant. You can't stand fish. Everything is registered and applied each week. Your plans, your rules."}
              </div>
            </div>
            <div className="flex flex-col items-center text-center gap-4 p-6 bg-white dark:bg-(--background-dark-green) rounded-2xl shadow-lg">
              <IoCalendar className="text-(--red) text-5xl" />
              <h3 className="text-(--dark-green) text-xl font-bold dark:text-white">
                {language ? "Odias elegir" : "You hate choosing"}
              </h3>
              <div className="text-(--grey) text-md">
                {language
                  ? 'Son las 9pm. Llegas cansado. "¿Qué hacemos de comer?" Ya no tienes que pensarlo. Solo cocina y disfruta.'
                  : "It's 6pm. You're tired. \"What's for dinner?\" You don't have to think about it anymore. Just cook and enjoy."}
              </div>
            </div>
          </div>
        </div>
        <div className="flex flex-col bg-(--background-dark-green) h-fit items-center text-center pt-15 pb-15 p-5 dark:bg-(--dark-green)">
          <h2 className="text-3xl md:text-4xl font-bold text-white w-9/10 max-w-7xl mb-12">
            {language ? "Preguntas frecuentes" : "Frequently asked questions"}
          </h2>
          <div className="w-9/10 max-w-4xl grid gap-6">
            <div className="text-left bg-white dark:bg-(--background-dark-green) p-6 rounded-2xl">
              <h3 className="text-(--dark-green) dark:text-white text-xl font-bold mb-3">
                {language
                  ? "¿Funciona con restricciones dietéticas?"
                  : "Does it work with dietary restrictions?"}
              </h3>
              <div className="text-(--grey)">
                {language
                  ? "Sí. Solo planifica con TU comida. Si eres vegetariano, solo añades comidas vegetarianas. Si no puedes comer gluten, no añades nada con gluten. Así de simple."
                  : "Yes. It only plans with YOUR food. If you're vegetarian, you only add vegetarian meals. If you can't eat gluten, you don't add anything with gluten. That simple."}
              </div>
            </div>
            <div className="text-left bg-white dark:bg-(--background-dark-green) p-6 rounded-2xl">
              <h3 className="text-(--dark-green) dark:text-white text-xl font-bold mb-3">
                {language ? "¿Mis datos son privados?" : "Is my data private?"}
              </h3>
              <div className="text-(--grey)">
                {language
                  ? "100%. Tus comidas son tuyas. Punto. No las compartimos, no las vendemos, no las tocamos. Nunca."
                  : "100%. Your meals are yours. Period. We don't share them, don't sell them, don't touch them. Ever."}
              </div>
            </div>
            <div className="text-left bg-white dark:bg-(--background-dark-green) p-6 rounded-2xl">
              <h3 className="text-(--dark-green) dark:text-white text-xl font-bold mb-3">
                {language ? "¿Hay versión gratuita?" : "Is there a free version?"}
              </h3>
              <div className="text-(--grey)">
                {language
                  ? "Sí. La app es gratis. Seveneat Plus son $3.99/mes y te da IA ilimitada, mejores planes, y acceso a todo lo nuevo que saquemos."
                  : "Yes. The app is free. Seveneat Plus is $3.99/mo and gives you unlimited AI, better plans, and access to everything new we release."}
              </div>
            </div>
            <div className="text-left bg-white dark:bg-(--background-dark-green) p-6 rounded-2xl">
              <h3 className="text-(--dark-green) dark:text-white text-xl font-bold mb-3">
                {language
                  ? "¿Dónde puedo descargarla?"
                  : "Where can I get it?"}
              </h3>
              <div className="text-(--grey)">
                {language ? "Ya está disponible en " : "It's available now on "}
                <a
                  href={PLAY_STORE_URL}
                  data-umami-event="play-store-click"
                  data-umami-event-location="faq"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-(--red) font-bold underline dark:text-(--green)"
                >
                  Google Play
                </a>
                {language ? " y en el " : " and the "}
                <a
                  href={APP_STORE_URL}
                  data-umami-event="app-store-click"
                  data-umami-event-location="faq"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-(--red) font-bold underline dark:text-(--green)"
                >
                  App Store
                </a>
                {language
                  ? ". Descárgala gratis y empieza a planificar hoy."
                  : ". Download it for free and start planning today."}
              </div>
            </div>
          </div>
        </div>
        <div className="flex flex-col bg-(--red) h-fit items-center text-center pt-15 pb-8">
          <h2
            id="download"
            className="scroll-mt-40 text-3xl font-bold md:text-4xl w-9/10 text-white"
          >
            {language ? "Descarga Seveneat ya" : "Get Seveneat now"}
          </h2>
          <div className="mt-5 text-md md:text-lg w-9/10 text-white">
            {language
              ? "Gratis para Android y iPhone. Empieza a planificar con tus propias comidas."
              : "Free for Android and iPhone. Start planning with your own meals."}
          </div>
          <div className="mt-8 flex flex-col sm:flex-row gap-4 items-center">
            <a
              href={APP_STORE_URL}
              data-umami-event="app-store-click"
              data-umami-event-location="download"
              target="_blank"
              rel="noopener noreferrer"
              className="w-56 flex flex-row items-center gap-3 px-6 py-3 bg-black text-white rounded-xl border-2 border-white button-animate"
            >
              <FaApple className="text-3xl" />
              <span className="flex flex-col items-start leading-tight">
                <span className="text-xs">{language ? "DESCÁRGALA EN EL" : "DOWNLOAD ON THE"}</span>
                <span className="text-xl font-bold">App Store</span>
              </span>
            </a>
            <a
              href={PLAY_STORE_URL}
              data-umami-event="play-store-click"
              data-umami-event-location="download"
              target="_blank"
              rel="noopener noreferrer"
              className="w-56 flex flex-row items-center gap-3 px-6 py-3 bg-black text-white rounded-xl border-2 border-white button-animate"
            >
              <FaGooglePlay className="text-3xl" />
              <span className="flex flex-col items-start leading-tight">
                <span className="text-xs">{language ? "DISPONIBLE EN" : "GET IT ON"}</span>
                <span className="text-xl font-bold">Google Play</span>
              </span>
            </a>
          </div>
          <h2 className="mt-14 text-2xl font-bold w-9/10 text-white">
            {language ? "Entérate de las novedades" : "Stay in the loop"}
          </h2>
          <div className="mt-3 text-md md:text-lg w-9/10 text-white">
            {language
              ? "Deja tu email y te contaremos las nuevas funciones antes que nadie."
              : "Leave your email and you'll hear about new features before anyone else."}
          </div>
          <div className={"flex flex-col md:flex-row gap-5 items-center mt-12"}>
            <input
              type="email"
              value={email}
              onChange={handleChange}
              id="email"
              name="email"
              placeholder={language ? "Correo electrónico" : "Email address"}
              required
              aria-describedby="email-description"
              className={"w-60 md:w-80 h-8 md:h-14 bg-white rounded-md p-2 pl-4"}
            ></input>
            <button
              onClick={joinWaitlist}
              className="h-fit md:h-fit p-3 md:p-4 w-fit bg-(--green) border-2 border-(--green) rounded-md text-(--white) font-bold text-md button-animate red-shadow"
            >
              {language ? "Suscribirme" : "Subscribe"}
            </button>
          </div>
          <div
            className={"flex flex-row text-white items-center text-sm gap-1 mt-6"}
          >
            <MdOutlineEmail></MdOutlineEmail>
            {language
              ? "Solo novedades de la app. Nada de spam."
              : "Only app news. No spam."}
          </div>
        </div>
      </main>
      <footer className="flex flex-col bg-(--dark-green) h-fit items-center">
        <div
          className={
            "flex flex-col md:flex-row md:items-center gap-8 h-auto justify-between w-9/10 mt-14"
          }
        >
          <div className={"flex flex-col gap-2 self-start"}>
            <div
              className={
                "flex flex-row items-center gap-2 text-white font-bold text-2xl"
              }
            >
              <img
                src={logo}
                alt="logo"
                width={40}
                height={40}
                className="w-10 h-8/10 aspect-square"
              />
              Seveneat
            </div>
            <div className={"text-white text-md"}>
              {language
                ? "Las comidas que ya haces, planificadas automáticamente"
                : "The meals you already make, automatically planned"}
            </div>
          </div>
          <div className={"flex flex-col items-center gap-2"}>
            <div className={"text-white font-bold text-md"}>Links</div>
            <div className={"flex flex-row flex-wrap justify-center items-center gap-x-6 gap-y-2 text-white"}>
              <a
                href={`/documents/privacyPolicy${language ? ".es" : ""}.html`}
                target="_blank"
                rel="noopener noreferrer"
              >
                {language ? "Política de Privacidad" : "Privacy Policy"}
              </a>
              <a
                href={`/documents/legalNotice${language ? ".es" : ""}.html`}
                target="_blank"
                rel="noopener noreferrer"
              >
                {language ? "Aviso Legal" : "Legal Notice"}
              </a>
              <a
                href={`/documents/termsOfService${language ? ".es" : ""}.html`}
                target="_blank"
                rel="noopener noreferrer"
              >
                {language ? "Términos del Servicio" : "Terms of Service"}
              </a>
              <a
                href={PLAY_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                data-umami-event="play-store-click"
                data-umami-event-location="footer"
              >
                Google Play
              </a>
              <a
                href={APP_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                data-umami-event="app-store-click"
                data-umami-event-location="footer"
              >
                App Store
              </a>
              <a
                href={"https://x.com/gonzalinux00"}
                target="_blank"
                rel="noopener noreferrer"
              >
                X (Twitter)
              </a>
              <a
                href={"https://github.com/gonzalinux"}
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub
              </a>
            </div>
          </div>
        </div>
        <div
          className={
            "flex flex-col gap-2 text-gray-500 text-lg mt-10 mb-10 text-center"
          }
        >
          <div>
            {language
              ? "© 2026 Seveneat. Todos los derechos reservados."
              : "© 2026 Seveneat. All rights reserved."}
          </div>
          <div className="text-sm">
            {language ? "Landing page creada por " : "Landing page created by "}
            <a
              href="https://github.com/daniherurb"
              target="_blank"
              rel="noopener noreferrer"
              className="underline text-gray-400 hover:text-gray-300 transition-colors"
            >
              daniherurb
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
