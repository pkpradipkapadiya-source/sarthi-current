# સારથિ કરંટ

સારથિ ડિજિટલ ક્લાસરૂમની પરીક્ષા તૈયારી એપ અને વેબસાઇટ.

- `index.html`, `privacy.html`: વેબસાઇટ
- `app/`: વેબ એપ
- `app/data/info.json`: ભરતી, પરીક્ષા, અને સમાચારની તારીખોની યાદી
- `app/data/news/`: રોજના સમાચાર, એક દિવસની એક ફાઇલ
- `app/data/mcq.json`: વિષયવાર પ્રશ્નો. દરેક લીટી: પ્રશ્ન|સાચો જવાબ|ખોટો|ખોટો|ખોટો|સમજૂતી
- `download/`: Android APK

APK ની signing key કે પાસવર્ડ અહીં મૂકવા નહીં.

ભારતનો નકશો: Victor Cazanave (svg-maps), CC BY 4.0. ગુજરાતનો નકશો: svgmap-gujarat, ISC. અક્ષર: Hind Vadodara, SIL OFL 1.1.

- `tools/videos.py`: YouTube વિડિયો પરીક્ષા અને વિષય પ્રમાણે ગોઠવે છે. ખોટા ફોલ્ડરનો સુધારો `tools/fix.json` માં.
- `tools/insta/bharti.py`: નવી ભરતીનું Instagram ચિત્ર અને લખાણ, કેટેગરી પ્રમાણે ઉંમર અને ફી સાથે.
