// Temperatures and Percentages questions, shared by wset2-temperatures-question-bank.html and wset2-remember.html
const TCH={1:"Serving Temperatures",2:"Fermentation Temperatures",3:"Environmental Temperatures",4:"Alcohol Levels"};
// [chapter, question, correct, wrong, wrong, wrong]
const TQ=[
[1,"Service temperature for sweet wines (e.g. Sauternes)?","Well chilled, 6–8°C (43–46°F)","Chilled, 7–10°C (45–50°F)","Lightly chilled, 10–13°C (50–55°F)","Room temperature, 15–18°C (59–64°F)"],
[1,"Service temperature for sparkling wines (e.g. Champagne)?","Well chilled, 6–10°C (43–50°F)","Chilled, 7–10°C (45–50°F)","Lightly chilled, 10–13°C (50–55°F)","Room temp or lightly chilled, 13–18°C (55–64°F)"],
[1,"Service temperature for light- and medium-bodied whites and rosé (e.g. Pinot Grigio)?","Chilled, 7–10°C (45–50°F)","Well chilled, 6–8°C (43–46°F)","Lightly chilled, 10–13°C (50–55°F)","Room temp or lightly chilled, 13–18°C (55–64°F)"],
[1,"Service temperature for full-bodied whites (e.g. oaked Chardonnay)?","Lightly chilled, 10–13°C (50–55°F)","Chilled, 7–10°C (45–50°F)","Well chilled, 6–8°C (43–46°F)","Room temperature, 15–18°C (59–64°F)"],
[1,"Service temperature for light-bodied reds (e.g. Beaujolais)?","Room temp or lightly chilled, 13–18°C (55–64°F)","Lightly chilled, 10–13°C (50–55°F)","Room temperature, 15–18°C (59–64°F)","Chilled, 7–10°C (45–50°F)"],
[1,"Service temperature for medium- and full-bodied reds (e.g. Shiraz)?","Room temperature, 15–18°C (59–64°F)","Room temp or lightly chilled, 13–18°C (55–64°F)","Warm, 18–22°C (64–72°F)","Lightly chilled, 10–13°C (50–55°F)"],
[2,"Fermentation temperature range for white wine?","12–22°C (54–72°F)","20–32°C (68–90°F)","5–10°C (41–50°F)","25–35°C (77–95°F)"],
[2,"Fermentation temperature range for rosé (once drained off the skins)?","12–22°C (54–72°F)","20–32°C (68–90°F)","8–12°C (46–54°F)","22–28°C (72–82°F)"],
[2,"Fermentation temperature range for red wine?","20–32°C (68–90°F)","12–22°C (54–72°F)","30–40°C (86–104°F)","15–25°C (59–77°F)"],
[3,"Average growing-season temperature for a cool climate?","16.5°C (62°F) or below","18.5°C (65°F) or below","14°C (57°F) or below","16.5–18.5°C (62–65°F)"],
[3,"Average growing-season temperature for a moderate climate?","16.5–18.5°C (62–65°F)","16.5°C (62°F) or below","18.5–21°C (65–70°F)","15–17°C (59–63°F)"],
[3,"Average growing-season temperature for a warm climate?","18.5–21°C (65–70°F)","16.5–18.5°C (62–65°F)","21–24°C (70–75°F)","17–19.5°C (63–67°F)"],
[4,"Low alcohol for a (non-fortified) wine is…","Below 11% abv","Below 12% abv","Below 10% abv","Below 9% abv"],
[4,"Medium alcohol for a (non-fortified) wine is…","11–13.9% abv","12–14.9% abv","10–12.9% abv","11.5–14.5% abv"],
[4,"High alcohol for a (non-fortified) wine is…","14% abv and above","13% abv and above","15% abv and above","14.5% abv and above"],
[4,"Low alcohol for a fortified wine is…","15–16.4% abv","14–15.9% abv","15–17.4% abv","16–17.4% abv"],
[4,"Medium alcohol for a fortified wine is…","16.5–18.4% abv","15–16.4% abv","17–19.4% abv","16–17.9% abv"],
[4,"High alcohol for a fortified wine is…","18.5% abv and above","17% abv and above","20% abv and above","16.5% abv and above"],
];
