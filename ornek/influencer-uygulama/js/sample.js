// hoursAgo counts back from the moment the demo starts. Announcements with "notify" are already in the
// influencers’ notifications.
export const SAMPLE = {
  "brands": [
    {
      "id": "b1",
      "name": "Orvelle",
      "avatar": "b1",
      "types": ["beauty"],
      "city": "Lyon",
      "email": "studio@orvelle.example",
      "sample": ["instagram", "tiktok"],
      "plan": "monthly"
    },
    {
      "id": "b2",
      "name": "Corvella Coffee",
      "avatar": "b2",
      "types": ["food"],
      "city": "Izmir",
      "email": "hello@corvella.example",
      "sample": ["instagram"]
    },
    {
      "id": "b3",
      "name": "Atelier Novane",
      "avatar": "b3",
      "types": ["fashion"],
      "city": "Paris",
      "email": "press@novane.example",
      "sample": ["instagram", "youtube"]
    },
    {
      "id": "b4",
      "name": "Movrek",
      "avatar": "b4",
      "types": ["fashion", "fitness"],
      "city": "Berlin",
      "email": "team@movrek.example",
      "sample": ["instagram", "tiktok"]
    },
    {
      "id": "b5",
      "name": "Audenne",
      "avatar": "b5",
      "types": ["tech"],
      "city": "London",
      "email": "hello@audenne.example",
      "sample": ["youtube"]
    },
    {
      "id": "b6",
      "name": "Oravine",
      "avatar": "b6",
      "types": ["fashion", "travel"],
      "city": "Marseille",
      "email": "stay@oravine.example",
      "sample": ["instagram"]
    },
    {
      "id": "b7",
      "name": "Lumbrek",
      "avatar": "b7",
      "types": ["home"],
      "city": "Istanbul",
      "email": "studio@lumbrek.example",
      "sample": ["instagram"]
    },
    {
      "id": "b8",
      "name": "Pombari",
      "avatar": "b8",
      "types": ["home", "family"],
      "city": "Ghent",
      "email": "play@pombari.example",
      "sample": ["instagram", "youtube"]
    },
    {
      "id": "b9",
      "name": "Vendri",
      "avatar": "b9",
      "types": ["food"],
      "city": "Bologna",
      "email": "kitchen@vendri.example",
      "sample": ["instagram", "tiktok"]
    },
    {
      "id": "b10",
      "name": "Tavorelle",
      "avatar": "b10",
      "types": ["food"],
      "city": "Barcelona",
      "email": "table@tavorelle.example",
      "sample": ["instagram", "tiktok"]
    }
  ],
  "influencers": [
    {
      "id": "i1",
      "name": "Lina Morvane",
      "avatar": "a1",
      "city": "Lyon",
      "email": "lina@morvane.example",
      "types": ["beauty", "fashion"],
      "followers": {
        "instagram": 24000,
        "tiktok": 8200
      },
      "sample": ["instagram", "tiktok"]
    },
    {
      "id": "i2",
      "name": "Mira Solenko",
      "avatar": "a2",
      "city": "Brussels",
      "email": "mira@solenko.example",
      "types": ["beauty"],
      "followers": {
        "instagram": 61000,
        "tiktok": 38000
      },
      "sample": ["instagram", "tiktok"]
    },
    {
      "id": "i3",
      "name": "Noah Wirthen",
      "avatar": "a3",
      "city": "Berlin",
      "email": "noah@wirthen.example",
      "types": ["fitness"],
      "followers": {
        "instagram": 18500,
        "youtube": 12400
      },
      "sample": ["instagram", "youtube"]
    },
    {
      "id": "i4",
      "name": "Amira Belhadri",
      "avatar": "a4",
      "city": "Marseille",
      "email": "amira@belhadri.example",
      "types": ["beauty", "fashion", "travel"],
      "followers": {
        "instagram": 33000,
        "tiktok": 52000
      },
      "sample": ["instagram", "tiktok"]
    },
    {
      "id": "i5",
      "name": "Deniz Arıtan",
      "avatar": "a5",
      "city": "Istanbul",
      "email": "deniz@aritan.example",
      "types": ["food", "travel"],
      "followers": {
        "instagram": 47000,
        "youtube": 29000
      },
      "sample": ["instagram", "youtube"]
    },
    {
      "id": "i6",
      "name": "Maya Okelle",
      "avatar": "a6",
      "city": "London",
      "email": "maya@okelle.example",
      "types": ["beauty"],
      "followers": {
        "tiktok": 74000,
        "youtube": 31000
      },
      "sample": ["tiktok", "youtube"]
    },
    {
      "id": "i7",
      "name": "Henri Valcourte",
      "avatar": "a7",
      "city": "Paris",
      "email": "henri@valcourte.example",
      "types": ["home", "family"],
      "followers": {
        "instagram": 15200,
        "youtube": 42000
      },
      "sample": ["instagram", "youtube"]
    },
    {
      "id": "i8",
      "name": "Clara Fennwick",
      "avatar": "a8",
      "city": "Dublin",
      "email": "clara@fennwick.example",
      "types": ["beauty", "fashion", "travel"],
      "followers": {
        "instagram": 29500,
        "tiktok": 26000
      },
      "sample": ["instagram", "tiktok"]
    }
  ],
  "announcements": [
    {
      "id": "s1",
      "brandId": "b1",
      "photo": "skincare",
      "types": ["beauty"],
      "platform": "instagram",
      "min": 10000,
      "gives": ["money", "products"],
      "budget": 800,
      "deadlineIn": 16,
      "hoursAgo": 50,
      "closed": false,
      "title": {
        "en": "Winter skincare launch",
        "fr": "Lancement des soins d’hiver",
        "tr": "Kış bakım serisi tanıtımı"
      },
      "desc": {
        "en": "Three short videos with our new night serum, filmed at home in soft light. We send the products.",
        "fr": "Trois courtes vidéos avec notre nouveau sérum de nuit, filmées chez vous en lumière douce. Nous envoyons les produits.",
        "tr": "Yeni gece serumumuzla üç kısa video. Evde, yumuşak ışıkta çekilecek. Ürünleri biz gönderiyoruz."
      },
      "perk": {
        "en": "The full night serum set, yours to keep",
        "fr": "Le coffret complet de sérums de nuit, à garder",
        "tr": "Gece serumu setinin tamamı sizin olur"
      }
    },
    {
      "id": "s2",
      "brandId": "b2",
      "photo": "coffee",
      "types": ["food"],
      "platform": "tiktok",
      "min": 50000,
      "gives": ["money"],
      "budget": 350,
      "deadlineIn": 9,
      "hoursAgo": 27,
      "closed": false,
      "title": {
        "en": "New coffee bar opening",
        "fr": "Ouverture d’un nouveau café",
        "tr": "Yeni kahve dükkânı açılışı"
      },
      "desc": {
        "en": "Come on opening day, order what you like and film your first sip. One video, posted the same week.",
        "fr": "Venez le jour de l’ouverture, commandez ce que vous voulez et filmez votre première gorgée. Une vidéo, publiée la même semaine.",
        "tr": "Açılış günü gelin, istediğinizi söyleyin, ilk yudumu çekin. Tek video, aynı hafta paylaşılacak."
      }
    },
    {
      "id": "s3",
      "brandId": "b3",
      "photo": "bag",
      "types": ["fashion"],
      "platform": "instagram",
      "min": 20000,
      "gives": ["products"],
      "deadlineIn": 21,
      "hoursAgo": 55,
      "closed": false,
      "title": {
        "en": "One bag, three outfits",
        "fr": "Un sac, trois tenues",
        "tr": "Bir çanta, üç kombin"
      },
      "desc": {
        "en": "Show our green leather bag on a workday, at the weekend and in the evening. One carousel and two stories.",
        "fr": "Montrez notre sac en cuir vert au travail, le week-end et en soirée. Un carrousel et deux stories.",
        "tr": "Yeşil deri çantamızı işte, hafta sonu ve akşam gösterin. Bir kaydırmalı gönderi, iki hikâye."
      },
      "perk": {
        "en": "The green leather bag, yours to keep",
        "fr": "Le sac en cuir vert, à garder",
        "tr": "Yeşil deri çanta sizin olur"
      }
    },
    {
      "id": "s4",
      "brandId": "b4",
      "photo": "shoe",
      "types": ["fashion", "fitness"],
      "platform": "instagram",
      "min": 15000,
      "gives": ["money", "products"],
      "budget": 500,
      "deadlineIn": 12,
      "hoursAgo": 75,
      "closed": false,
      "title": {
        "en": "First ten runs in new shoes",
        "fr": "Dix sorties avec des chaussures neuves",
        "tr": "Yeni ayakkabıyla ilk on koşu"
      },
      "desc": {
        "en": "Run in them for two weeks, then tell people honestly how they feel. Two videos and one photo.",
        "fr": "Courez avec pendant deux semaines, puis dites franchement ce que vous en pensez. Deux vidéos et une photo.",
        "tr": "İki hafta bununla koşun, sonra nasıl olduğunu dürüstçe anlatın. İki video, bir fotoğraf."
      },
      "perk": {
        "en": "The running shoes, yours to keep",
        "fr": "Les chaussures de course, à garder",
        "tr": "Koşu ayakkabısı sizin olur"
      }
    },
    {
      "id": "s5",
      "brandId": "b5",
      "photo": "headphones",
      "types": ["tech"],
      "platform": "youtube",
      "min": 30000,
      "gives": ["money"],
      "budget": 1200,
      "deadlineIn": 25,
      "hoursAgo": 80,
      "closed": false,
      "title": {
        "en": "Headphones on a noisy commute",
        "fr": "Un casque dans le métro bondé",
        "tr": "Gürültülü yolda kulaklık denemesi"
      },
      "desc": {
        "en": "One video of 6 to 8 minutes. Test the noise cancelling on a bus, a train and a busy street.",
        "fr": "Une vidéo de 6 à 8 minutes. Testez la réduction de bruit dans un bus, un train et une rue animée.",
        "tr": "6 ile 8 dakika arası tek video. Gürültü engellemeyi otobüste, trende ve kalabalık sokakta deneyin."
      }
    },
    {
      "id": "s6",
      "brandId": "b6",
      "photo": "hotelroom",
      "types": ["fashion", "travel"],
      "platform": "instagram",
      "min": 40000,
      "gives": ["stay"],
      "deadlineIn": 30,
      "hoursAgo": 21,
      "closed": false,
      "title": {
        "en": "A weekend by the sea",
        "fr": "Un week-end au bord de la mer",
        "tr": "Deniz kenarında bir hafta sonu"
      },
      "desc": {
        "en": "Two nights in our small hotel with breakfast. Show the room, the walk to the beach and the morning view.",
        "fr": "Deux nuits dans notre petit hôtel, petit-déjeuner compris. Montrez la chambre, le chemin vers la plage et la vue du matin.",
        "tr": "Küçük otelimizde kahvaltı dâhil iki gece. Odayı, sahile inen yolu ve sabah manzarasını gösterin."
      },
      "perk": {
        "en": "Two nights with breakfast",
        "fr": "Deux nuits avec petit-déjeuner",
        "tr": "Kahvaltı dâhil iki gece"
      }
    },
    {
      "id": "s7",
      "brandId": "b1",
      "photo": "cream",
      "types": ["beauty"],
      "platform": "tiktok",
      "min": 5000,
      "gives": ["money"],
      "budget": 450,
      "deadlineIn": 7,
      "hoursAgo": 122,
      "closed": false,
      "title": {
        "en": "Night cream, first impressions",
        "fr": "Crème de nuit, premières impressions",
        "tr": "Gece kremi, ilk izlenim"
      },
      "desc": {
        "en": "One video. Open the jar on camera and tell us what you notice first.",
        "fr": "Une vidéo. Ouvrez le pot face caméra et dites ce que vous remarquez en premier.",
        "tr": "Tek video. Kavanozu kamera önünde açın, ilk neyi fark ettiğinizi söyleyin."
      }
    },
    {
      "id": "s8",
      "brandId": "b7",
      "photo": "vase",
      "types": ["home"],
      "platform": "instagram",
      "min": 5000,
      "gives": ["products"],
      "deadlineIn": 5,
      "hoursAgo": 195,
      "closed": false,
      "title": {
        "en": "Warm light for small rooms",
        "fr": "Une lumière douce pour les petites pièces",
        "tr": "Küçük odalara sıcak ışık"
      },
      "desc": {
        "en": "Put our mushroom lamp in your own home and show the corner before and after.",
        "fr": "Installez notre lampe champignon chez vous et montrez le coin avant et après.",
        "tr": "Mantar lambamızı evinize koyun, köşenin önceki ve sonraki hâlini gösterin."
      },
      "perk": {
        "en": "The mushroom lamp, yours to keep",
        "fr": "La lampe champignon, à garder",
        "tr": "Mantar lamba sizin olur"
      }
    },
    {
      "id": "s9",
      "brandId": "b8",
      "photo": "blocks",
      "types": ["home", "family"],
      "platform": "tiktok",
      "min": 5000,
      "gives": ["money"],
      "budget": 300,
      "deadlineIn": 14,
      "hoursAgo": 146,
      "closed": false,
      "title": {
        "en": "Wooden blocks on a rainy Sunday",
        "fr": "Des cubes en bois un dimanche de pluie",
        "tr": "Yağmurlu pazar, ahşap bloklar"
      },
      "desc": {
        "en": "Build something together with our blocks. Hands and toys are enough, children’s faces are not needed.",
        "fr": "Construisez quelque chose avec nos cubes. Les mains et les jouets suffisent, pas besoin de montrer le visage des enfants.",
        "tr": "Bloklarımızla birlikte bir şey yapın. Eller ve oyuncaklar yeter, çocukların yüzü görünmesin."
      }
    },
    {
      "id": "s10",
      "brandId": "b9",
      "photo": "pasta",
      "types": ["food"],
      "platform": "instagram",
      "min": 8000,
      "gives": ["money"],
      "budget": 400,
      "deadlineIn": 4,
      "hoursAgo": 218,
      "closed": false,
      "title": {
        "en": "Fresh pasta in ten minutes",
        "fr": "Des pâtes fraîches en dix minutes",
        "tr": "On dakikada taze makarna"
      },
      "desc": {
        "en": "Cook our tagliatelle with a sauce of your own and write the recipe under the post.",
        "fr": "Cuisinez nos tagliatelles avec votre propre sauce et écrivez la recette sous la publication.",
        "tr": "Tagliatellemizi kendi sosunuzla pişirin, tarifi gönderinin altına yazın."
      }
    },
    {
      "id": "s11",
      "brandId": "b1",
      "photo": "perfume",
      "types": ["beauty"],
      "platform": "youtube",
      "min": 10000,
      "gives": ["money"],
      "budget": 700,
      "deadlineIn": -3,
      "hoursAgo": 580,
      "closed": true,
      "title": {
        "en": "Perfume gift guide",
        "fr": "Guide cadeaux parfum",
        "tr": "Parfüm hediye rehberi"
      },
      "desc": {
        "en": "One video with five gift ideas. Ours is one of them.",
        "fr": "Une vidéo avec cinq idées de cadeaux, dont la nôtre.",
        "tr": "Beş hediye fikri olan tek video. Biri bizimki."
      }
    },
    {
      "id": "s12",
      "brandId": "b6",
      "photo": "pool",
      "types": ["travel"],
      "platform": "instagram",
      "min": 15000,
      "gives": ["money", "stay"],
      "budget": 300,
      "deadlineIn": 18,
      "hoursAgo": 5,
      "notify": true,
      "closed": false,
      "title": {
        "en": "Evening light by the pool",
        "fr": "La piscine au coucher du soleil",
        "tr": "Havuz başında gün batımı"
      },
      "desc": {
        "en": "Arrive in the afternoon and film the pool as the sun goes down. One video and three stories.",
        "fr": "Arrivez dans l’après-midi et filmez la piscine au coucher du soleil. Une vidéo et trois stories.",
        "tr": "Öğleden sonra gelin, gün batarken havuzu çekin. Bir video, üç hikâye."
      },
      "perk": {
        "en": "One night for two with breakfast",
        "fr": "Une nuit pour deux avec petit-déjeuner",
        "tr": "İki kişilik bir gece, kahvaltı dâhil"
      }
    },
    {
      "id": "s13",
      "brandId": "b10",
      "photo": "table",
      "types": ["food"],
      "platform": "instagram",
      "min": 8000,
      "gives": ["meal"],
      "deadlineIn": 11,
      "hoursAgo": 2,
      "notify": true,
      "closed": false,
      "title": {
        "en": "Dinner is on us",
        "fr": "On vous invite à dîner",
        "tr": "Akşam yemeği bizden"
      },
      "desc": {
        "en": "Come on a weekday evening, order what you like and show the room and the plates. One video and two stories.",
        "fr": "Venez un soir de semaine, commandez ce qui vous plaît et montrez la salle et les assiettes. Une vidéo et deux stories.",
        "tr": "Hafta içi bir akşam gelin, istediğinizi seçin, salonu ve tabakları gösterin. Bir video, iki hikâye."
      },
      "perk": {
        "en": "Dinner for two, drinks included",
        "fr": "Un dîner pour deux, boissons comprises",
        "tr": "İçecekler dâhil iki kişilik akşam yemeği"
      }
    }
  ],
  "applications": [
    {
      "id": "p1",
      "annId": "s1",
      "infId": "i4",
      "status": "pending",
      "ago": 0,
      "seenByBrand": false,
      "note": {
        "en": "I film my evening routine every Sunday. Your serum would fit in without changing anything.",
        "fr": "Je filme ma routine du soir tous les dimanches. Votre sérum y trouverait sa place naturellement.",
        "tr": "Her pazar akşam bakımımı çekiyorum. Serumunuz araya doğal bir şekilde girer."
      }
    },
    {
      "id": "p2",
      "annId": "s1",
      "infId": "i2",
      "status": "pending",
      "ago": 0,
      "seenByBrand": false,
      "note": {
        "en": "I can send the three videos within a week of receiving the products.",
        "fr": "Je peux envoyer les trois vidéos dans la semaine qui suit la réception des produits.",
        "tr": "Ürünler elime geçtikten sonra bir hafta içinde üç videoyu da gönderirim."
      }
    },
    {
      "id": "p3",
      "annId": "s1",
      "infId": "i8",
      "status": "accepted",
      "ago": 1,
      "seenByBrand": true,
      "note": {
        "en": "I have dry skin and winter is hard on it, so I would really use this every night.",
        "fr": "J’ai la peau sèche et l’hiver ne l’arrange pas. Je l’utiliserais vraiment tous les soirs.",
        "tr": "Cildim kuru, kışın daha da zorlanıyor. Bunu gerçekten her gece kullanırım."
      }
    },
    {
      "id": "p4",
      "annId": "s7",
      "infId": "i6",
      "status": "pending",
      "ago": 2,
      "seenByBrand": true,
      "note": {
        "en": "My unboxing videos are one take, no cuts. I think that suits a first impression.",
        "fr": "Mes vidéos de déballage sont tournées en une seule prise. Je trouve que ça convient bien à une première impression.",
        "tr": "Kutu açma videolarımı tek seferde, kesmeden çekiyorum. İlk izlenime uyar bence."
      }
    },
    {
      "id": "p5",
      "annId": "s7",
      "infId": "i4",
      "status": "declined",
      "ago": 3,
      "seenByBrand": true,
      "note": {
        "en": "I would like to try the cream together with my mother.",
        "fr": "J’aimerais essayer la crème avec ma mère.",
        "tr": "Kremi annemle birlikte denemek isterim."
      }
    },
    {
      "id": "p6",
      "annId": "s11",
      "infId": "i6",
      "status": "accepted",
      "ago": 20,
      "seenByBrand": true,
      "note": {
        "en": "I already planned a gift video for December.",
        "fr": "J’avais déjà prévu une vidéo cadeaux pour décembre.",
        "tr": "Aralık için zaten bir hediye videosu planlıyordum."
      }
    },
    {
      "id": "p7",
      "annId": "s8",
      "infId": "i1",
      "status": "accepted",
      "ago": 6,
      "seenByBrand": true,
      "seenByInfluencer": true,
      "note": {
        "en": "I have a dark reading corner at home. It would be a good before and after.",
        "fr": "J’ai un coin lecture sombre chez moi. L’avant et après serait parlant.",
        "tr": "Evde karanlık bir okuma köşem var. Öncesi ve sonrası güzel olur."
      }
    },
    {
      "id": "p8",
      "annId": "s9",
      "infId": "i1",
      "status": "pending",
      "ago": 2,
      "seenByBrand": false,
      "note": {
        "en": "My niece is four and loves building towers.",
        "fr": "Ma nièce a quatre ans et adore construire des tours.",
        "tr": "Yeğenim dört yaşında, kule yapmaya bayılıyor."
      }
    },
    {
      "id": "p9",
      "annId": "s10",
      "infId": "i1",
      "status": "declined",
      "ago": 5,
      "seenByBrand": true,
      "seenByInfluencer": true,
      "note": {
        "en": "I would make a lemon and butter sauce, five ingredients in total.",
        "fr": "Je ferais une sauce au citron et au beurre, cinq ingrédients en tout.",
        "tr": "Limonlu tereyağlı bir sos yaparım, toplam beş malzeme."
      }
    },
    {
      "id": "p10",
      "annId": "s7",
      "infId": "i1",
      "status": "accepted",
      "ago": 1,
      "seenByBrand": true,
      "seenByInfluencer": true,
      "note": {
        "en": "I’ll film my first time using the cream in my evening routine.",
        "fr": "Je filmerai la première application de la crème dans ma routine du soir.",
        "tr": "Kremi ilk kez akşam bakımımda sürerken çekeceğim."
      }
    },
    {
      "id": "p11",
      "annId": "s13",
      "infId": "i5",
      "status": "pending",
      "ago": 0,
      "seenByBrand": false,
      "note": {
        "en": "I film one restaurant a week. Tuesday evenings suit me best.",
        "fr": "Je filme un restaurant par semaine. Le mardi soir me convient le mieux.",
        "tr": "Her hafta bir restoran çekiyorum. En rahat günüm salı akşamı."
      }
    },
    {
      "id": "p12",
      "annId": "s12",
      "infId": "i4",
      "status": "pending",
      "ago": 0,
      "seenByBrand": false,
      "note": {
        "en": "I live nearby and know how the light falls there in the evening.",
        "fr": "J’habite tout près et je connais bien la lumière du soir là-bas.",
        "tr": "Yakında oturuyorum, akşam ışığının oraya nasıl düştüğünü bilirim."
      }
    }
  ],
  "posts": [
    {
      "id": "w1",
      "role": "influencer",
      "ownerId": "i5",
      "video": "coffee",
      "hoursAgo": 3,
      "forBrand": "b2",
      "text": {
        "en": "First pour of the morning, before the bar gets busy.",
        "fr": "Le premier café du matin, avant le monde au comptoir.",
        "tr": "Bar kalabalıklaşmadan günün ilk kahvesi."
      }
    },
    {
      "id": "w2",
      "role": "influencer",
      "ownerId": "i1",
      "photo": "cream",
      "hoursAgo": 7,
      "forBrand": "b1",
      "text": {
        "en": "A week with this night cream. The texture is lighter than it looks.",
        "fr": "Une semaine avec cette crème de nuit. La texture est plus légère qu’elle n’en a l’air.",
        "tr": "Bu gece kremiyle bir hafta geçti. Dokusu göründüğünden hafif."
      }
    },
    {
      "id": "w3",
      "role": "brand",
      "ownerId": "b2",
      "photo": "espresso",
      "hoursAgo": 10,
      "text": {
        "en": "Our winter espresso is on the bar from today.",
        "fr": "Notre espresso d’hiver est au comptoir dès aujourd’hui.",
        "tr": "Kış espressomuz bugünden itibaren barda."
      }
    },
    {
      "id": "w4",
      "role": "influencer",
      "ownerId": "i3",
      "photo": "shoe",
      "hoursAgo": 25,
      "forBrand": "b4",
      "text": {
        "en": "Run number ten. Still no blisters.",
        "fr": "Dixième sortie. Toujours pas d’ampoules.",
        "tr": "Onuncu koşu. Hâlâ su toplamadı."
      }
    },
    {
      "id": "w5",
      "role": "influencer",
      "ownerId": "i1",
      "photo": "vase",
      "hoursAgo": 31,
      "forBrand": "b7",
      "text": {
        "en": "My reading corner, finally with the right light.",
        "fr": "Mon coin lecture, enfin avec la bonne lumière.",
        "tr": "Okuma köşem sonunda doğru ışığa kavuştu."
      }
    },
    {
      "id": "w6",
      "role": "influencer",
      "ownerId": "i6",
      "video": "perfume",
      "hoursAgo": 49,
      "forBrand": "b1",
      "text": {
        "en": "Number three on my gift list this year.",
        "fr": "Numéro trois de ma liste de cadeaux cette année.",
        "tr": "Bu yılki hediye listemin üçüncüsü."
      }
    },
    {
      "id": "w7",
      "role": "influencer",
      "ownerId": "i7",
      "photo": "blocks",
      "hoursAgo": 53,
      "forBrand": "b8",
      "text": {
        "en": "Two hours of rain, one very tall tower.",
        "fr": "Deux heures de pluie, une très haute tour.",
        "tr": "İki saat yağmur, çok yüksek bir kule."
      }
    },
    {
      "id": "w8",
      "role": "influencer",
      "ownerId": "i8",
      "photo": "suitcase",
      "hoursAgo": 58,
      "text": {
        "en": "Packed for four days, hand luggage only.",
        "fr": "Quatre jours, un seul bagage cabine.",
        "tr": "Dört günlük bavul, yalnız el bagajı."
      }
    },
    {
      "id": "w9",
      "role": "influencer",
      "ownerId": "i5",
      "photo": "pasta",
      "hoursAgo": 74,
      "forBrand": "b9",
      "text": {
        "en": "Ten minutes from flour to plate. I timed it.",
        "fr": "Dix minutes de la farine à l’assiette. J’ai chronométré.",
        "tr": "Undan tabağa on dakika. Süre tuttum."
      }
    },
    {
      "id": "w10",
      "role": "influencer",
      "ownerId": "i4",
      "photo": "bag",
      "hoursAgo": 79,
      "forBrand": "b3",
      "text": {
        "en": "The third outfit with the same bag is my favourite.",
        "fr": "La troisième tenue avec ce sac est ma préférée.",
        "tr": "Aynı çantayla yaptığım üçüncü kombin favorim."
      }
    },
    {
      "id": "w11",
      "role": "influencer",
      "ownerId": "i1",
      "photo": "shirts",
      "hoursAgo": 99,
      "text": {
        "en": "Sunday is for ironing and a good podcast.",
        "fr": "Le dimanche, c’est repassage et bon podcast.",
        "tr": "Pazar günü ütü ve güzel bir podcast demek."
      }
    },
    {
      "id": "w12",
      "role": "influencer",
      "ownerId": "i2",
      "photo": "headphones",
      "hoursAgo": 121,
      "forBrand": "b5",
      "text": {
        "en": "My train is loud. This is how I edit on it.",
        "fr": "Mon train est bruyant. Voilà comment j’y fais mes montages.",
        "tr": "Trenim gürültülü. Yolda böyle montaj yapıyorum."
      }
    }
  ],
  "sampleBrandAccount": "b1",
  "sampleInfluencerAccount": "i1"
};

// How each language writes the cities of the examples. The others are the same everywhere.
export const CITY_NAMES = {
  Barcelona: { en: 'Barcelona', fr: 'Barcelone', tr: 'Barselona' },
  Bologna: { en: 'Bologna', fr: 'Bologne', tr: 'Bologna' },
  Brussels: { en: 'Brussels', fr: 'Bruxelles', tr: 'Brüksel' },
  Ghent: { en: 'Ghent', fr: 'Gand', tr: 'Gent' },
  Istanbul: { en: 'Istanbul', fr: 'Istanbul', tr: 'İstanbul' },
  Izmir: { en: 'Izmir', fr: 'Izmir', tr: 'İzmir' },
  London: { en: 'London', fr: 'Londres', tr: 'Londra' },
  Marseille: { en: 'Marseille', fr: 'Marseille', tr: 'Marsilya' },
};

// Conversations of the accepted examples, all on the day of the application. The texts are in lang/*.js.
export const SAMPLE_CHATS = {
  p3: [
    { from: 'brand', hour: 9, minute: 30, text: 'chat.example1' },
    { from: 'influencer', hour: 9, minute: 33, text: 'chat.example2' },
    { from: 'brand', hour: 9, minute: 39, text: 'chat.example3' },
    { from: 'influencer', hour: 17, minute: 10, text: 'chat.example4', withPhoto: true },
    { from: 'brand', hour: 17, minute: 40, text: 'chat.example5' },
  ],
  p6: [
    { from: 'brand', hour: 14, minute: 5, text: 'chat.perfume1' },
    { from: 'influencer', hour: 14, minute: 20, text: 'chat.perfume2' },
    { from: 'brand', hour: 14, minute: 26, text: 'chat.perfume3' },
  ],
  p7: [
    { from: 'influencer', hour: 11, minute: 15, text: 'chat.lamp1', withPhoto: true },
    { from: 'brand', hour: 11, minute: 40, text: 'chat.lamp2' },
    { from: 'influencer', hour: 11, minute: 52, text: 'chat.lamp3' },
  ],
  p10: [
    { from: 'brand', hour: 18, minute: 0, text: 'chat.cream1' },
    { from: 'influencer', hour: 18, minute: 8, text: 'chat.cream2' },
    { from: 'brand', hour: 18, minute: 15, text: 'chat.cream3' },
  ],
};

// Photos already in the demo.
export const SAMPLE_CHAT_PHOTOS = {
  p3: { photo: 'skincare', size: 19612 },
  p7: { photo: 'vase', size: 16158 },
};
