export const business = {
  name: "Trattoria Verdella",
  short: "Verdella",
  street: "418 Alder Street",
  city: "Fernhill, OR 97211",
  phone: "(503) 555-0142",
  phoneHref: "tel:+15035550142",
  email: "tavola@verdella.example",
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=Italian+restaurant",
  instagram: "https://www.instagram.com/",
};

export const hours = [
  { days: "Monday", time: "Closed" },
  { days: "Tuesday – Thursday", time: "5:00 – 10:00 pm" },
  { days: "Friday", time: "11:30 am – 2:30 pm, 5:00 – 11:00 pm" },
  { days: "Saturday", time: "11:30 am – 2:30 pm, 5:00 – 11:00 pm" },
  { days: "Sunday", time: "11:30 am – 2:30 pm, 4:00 – 9:00 pm" },
];

export const specials = [
  { name: "Wood-fired porchetta", detail: "Crackling, salsa verde, braised cannellini", price: "31" },
  { name: "Squid ink tagliolini", detail: "Dungeness crab, Calabrian chili, lemon", price: "29" },
  { name: "Blood orange crostata", detail: "Almond crust, mascarpone cream", price: "11" },
];

export type Diet = "V" | "GF";
export type MenuItem = { name: string; detail: string; price: string; diet?: Diet[] };
export type MenuSection = { title: string; note?: string; items: MenuItem[] };
export type Menu = { id: string; label: string; served: string; sections: MenuSection[] };

export const menus: Menu[] = [
  {
    id: "dinner",
    label: "Dinner",
    served: "Served Tuesday to Sunday from 5 pm (4 pm on Sundays).",
    sections: [
      {
        title: "Antipasti",
        items: [
          { name: "Burrata", detail: "Blistered cherry tomatoes, basil oil, grilled sourdough", price: "16", diet: ["V"] },
          { name: "Fritto misto", detail: "Squid, shrimp and lemon slices, Calabrian aioli", price: "19" },
          { name: "Saffron arancini", detail: "Three risotto croquettes with a fontina center", price: "12", diet: ["V"] },
          { name: "Little gem salad", detail: "Anchovy dressing, pecorino, toasted crumbs", price: "13" },
          { name: "Beef carpaccio", detail: "Arugula, capers, shaved parmigiano, olive oil", price: "17", diet: ["GF"] },
        ],
      },
      {
        title: "Pasta",
        note: "Rolled by hand every morning. Gluten-free pasta available for any dish, +3.",
        items: [
          { name: "Tagliatelle al ragù", detail: "Beef and pork ragù cooked for six hours, parmigiano", price: "26" },
          { name: "Cacio e pepe", detail: "Tonnarelli, pecorino romano, cracked black pepper", price: "22", diet: ["V"] },
          { name: "Spaghetti alle vongole", detail: "Manila clams, garlic, chili, white wine, parsley", price: "28" },
          { name: "Pappardelle ai funghi", detail: "Wild mushrooms, thyme, brown butter", price: "25", diet: ["V"] },
          { name: "Ricotta gnudi", detail: "Sage butter, lemon zest, parmigiano", price: "23", diet: ["V"] },
        ],
      },
      {
        title: "Pizze dal forno",
        note: "Twelve-inch pizzas from the wood-fired oven, 48-hour dough.",
        items: [
          { name: "Margherita", detail: "San Marzano tomato, fior di latte, basil", price: "17", diet: ["V"] },
          { name: "Diavola", detail: "Spicy salami, mozzarella, chili honey", price: "20" },
          { name: "Funghi bianca", detail: "Roasted mushrooms, taleggio, thyme, no sauce", price: "20", diet: ["V"] },
          { name: "Verdella", detail: "Prosciutto, arugula, lemon, stracciatella", price: "22" },
        ],
      },
      {
        title: "Secondi",
        items: [
          { name: "Pollo al mattone", detail: "Brick-pressed half chicken, salsa verde, charred lemon", price: "29", diet: ["GF"] },
          { name: "Whole roasted branzino", detail: "Fennel, Castelvetrano olives, lemon", price: "36", diet: ["GF"] },
          { name: "Bistecca", detail: "16 oz ribeye, rosemary potatoes, peppercorn jus", price: "52", diet: ["GF"] },
        ],
      },
    ],
  },
  {
    id: "lunch",
    label: "Weekend lunch",
    served: "Friday to Sunday, 11:30 am to 2:30 pm.",
    sections: [
      {
        title: "Panini & focaccia",
        items: [
          { name: "Porchetta panino", detail: "Salsa verde, arugula, ciabatta", price: "16" },
          { name: "Caprese focaccia", detail: "Fior di latte, tomato, basil pesto", price: "14", diet: ["V"] },
          { name: "Meatball sub", detail: "Pork and beef meatballs, marinara, provolone", price: "15" },
        ],
      },
      {
        title: "Lunch plates",
        items: [
          { name: "Half pasta and salad", detail: "Any pasta from the dinner menu with a little gem salad", price: "19" },
          { name: "Pizza al taglio", detail: "Two squares of the day’s Roman-style pizza", price: "12" },
          { name: "Minestrone", detail: "Spring vegetables, borlotti beans, warm focaccia", price: "11", diet: ["V"] },
        ],
      },
    ],
  },
  {
    id: "dolci",
    label: "Dolci",
    served: "Desserts are made in-house each afternoon.",
    sections: [
      {
        title: "Dolci",
        items: [
          { name: "Tiramisù", detail: "Espresso-soaked ladyfingers, mascarpone, cocoa", price: "11", diet: ["V"] },
          { name: "Olive oil cake", detail: "Candied citrus, whipped crème fraîche", price: "10", diet: ["V"] },
          { name: "Panna cotta", detail: "Roasted strawberries, aged balsamic", price: "10", diet: ["V", "GF"] },
          { name: "Affogato", detail: "Vanilla gelato drowned in a shot of espresso", price: "8", diet: ["V", "GF"] },
          { name: "Pistachio cannoli", detail: "Sweet ricotta, dark chocolate, pistachio", price: "9", diet: ["V"] },
        ],
      },
    ],
  },
  {
    id: "drinks",
    label: "Wine & drinks",
    served: "Full wine list of 60 Italian bottles available at the table.",
    sections: [
      {
        title: "Wine by the glass",
        items: [
          { name: "Prosecco", detail: "Treviso, Veneto. Dry, green apple", price: "12" },
          { name: "Vermentino", detail: "Sardinia. Saline, citrus peel", price: "13" },
          { name: "Chianti Classico", detail: "Tuscany. Sour cherry, dried herbs", price: "14" },
          { name: "Langhe Nebbiolo", detail: "Piedmont. Rose, tar, firm tannin", price: "16" },
        ],
      },
      {
        title: "Cocktails",
        items: [
          { name: "Negroni", detail: "Gin, Campari, sweet vermouth", price: "14" },
          { name: "Aperol spritz", detail: "Aperol, prosecco, soda, orange", price: "13" },
          { name: "Verdella sour", detail: "Limoncello, lemon, egg white, thyme", price: "14" },
          { name: "Garden spritz", detail: "Non-alcoholic. Bitter orange, rosemary, tonic", price: "9" },
        ],
      },
      {
        title: "Coffee",
        items: [
          { name: "Espresso", detail: "Single origin, roasted locally", price: "4" },
          { name: "Cappuccino", detail: "Whole, oat or almond milk", price: "5" },
        ],
      },
    ],
  },
];

export const reviews = [
  {
    quote: "The cacio e pepe is the best I’ve had outside Rome, and they remembered our anniversary without us mentioning it twice.",
    name: "Dana R.",
    context: "Anniversary dinner",
  },
  {
    quote: "We sat at the counter and watched the pizzas go in and out of the oven. Friendly, unhurried, and the tiramisù is enormous.",
    name: "Marcus T.",
    context: "Friday night at the counter",
  },
  {
    quote: "Booked the back room for my dad’s 70th. Twenty of us, family-style platters, and not one person left hungry.",
    name: "Priya S.",
    context: "Private dining, party of 20",
  },
  {
    quote: "A real neighborhood place. The weekend lunch panini are worth the walk across town.",
    name: "Owen L.",
    context: "Saturday lunch",
  },
];
