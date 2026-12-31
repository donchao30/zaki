/* Zaki — prix affichés dans la devise du joueur.
   Les applis iOS et Android actuelles ne transmettent pas le prix du store au jeu.
   Ordre : 1) prix localisé fourni par le pont natif (si une future version l'expose),
           2) pays du pont natif, sinon fuseau horaire de l'appareil, sinon région de la langue,
              puis tarif App Store de ce pays (table ci-dessous, 175 pays),
           3) pays en euros connu : tarif France ; sinon aucun prix en euros affiché (« … »).
   Table : tarifs App Store Connect par pays (customerPrice), gemmes puis Passe Premium. */
(() => {
  const SKUS = ['gems_250', 'gems_800', 'gems_1600', 'gems_3500', 'gems_7500', 'gems_16000', 'pass_premium'];
  const TABLE = 'AE:AED 7.99,14.99,24.99,49.99,99.99,199.99,14.99|AF:USD 1.99,3.99,6.99,12.99,24.99,49.99,3.99|AG:USD 1.99,3.99,6.99,12.99,24.99,49.99,3.99|AI:USD 1.99,3.99,6.99,12.99,24.99,49.99,3.99|AL:USD 1.99,4.99,7.99,14.99,29.99,59.99,4.99|AM:USD 1.99,4.99,7.99,14.99,29.99,59.99,4.99|AO:USD 1.99,3.99,6.99,12.99,24.99,49.99,3.99|AR:USD 1.99,3.99,6.99,12.99,24.99,49.99,3.99|AT:EUR 1.99,4.99,7.99,14.99,29.99,59.99,4.99|AU:AUD 2.99,5.99,9.99,19.99,39.99,79.99,5.99|AZ:USD 1.99,4.99,7.99,14.99,29.99,59.99,4.99|BA:EUR 1.99,4.99,7.99,14.99,29.99,59.99,4.99|BB:USD 1.99,4.99,7.99,14.99,29.99,59.99,4.99|BE:EUR 1.99,4.99,7.99,14.99,29.99,59.99,4.99|BF:USD 1.99,3.99,6.99,12.99,24.99,49.99,3.99|BG:EUR 1.99,4.99,7.99,14.99,29.99,59.99,4.99|BH:USD 1.99,3.99,7.99,14.99,29.99,49.99,3.99|BJ:USD 1.99,4.99,7.99,14.99,29.99,59.99,4.99|BM:USD 1.99,3.99,6.99,12.99,24.99,49.99,3.99|BN:USD 1.99,3.99,6.99,12.99,24.99,49.99,3.99|BO:USD 1.99,3.99,6.99,12.99,24.99,49.99,3.99|BR:BRL 12.9,24.9,49.9,79.9,149.9,299.9,24.9|BS:USD 1.99,3.99,7.99,14.99,29.99,49.99,3.99|BT:USD 1.99,3.99,6.99,12.99,24.99,49.99,3.99|BW:USD 1.99,3.99,7.99,14.99,29.99,49.99,3.99|BY:USD 1.99,4.99,7.99,14.99,29.99,59.99,4.99|BZ:USD 1.99,3.99,6.99,12.99,24.99,49.99,3.99|CA:CAD 2.99,4.99,9.99,17.99,34.99,69.99,4.99|CD:USD 1.99,3.99,6.99,12.99,24.99,49.99,3.99|CG:USD 1.99,4.99,7.99,14.99,29.99,59.99,4.99|CH:CHF 2,3,6,10,20,40,3|CI:USD 1.99,4.99,7.99,14.99,29.99,59.99,4.99|CL:CLP 1990,4990,7990,14990,29990,59990,4990|CM:USD 1.99,4.99,7.99,14.99,29.99,59.99,4.99|CN:CNY 15,28,48,88,168,328,28|CO:COP 7900,14900,24900,49900,99900,199900,14900|CR:USD 1.99,3.99,6.99,12.99,24.99,49.99,3.99|CV:USD 1.99,3.99,6.99,12.99,24.99,49.99,3.99|CY:EUR 1.99,4.99,7.99,14.99,29.99,59.99,4.99|CZ:CZK 49,99,199,349,699,1290,99|DE:EUR 1.99,4.99,7.99,14.99,29.99,59.99,4.99|DK:DKK 19,39,59,99,199,399,39|DM:USD 1.99,3.99,6.99,12.99,24.99,49.99,3.99|DO:USD 1.99,3.99,6.99,12.99,24.99,49.99,3.99|DZ:USD 1.99,3.99,6.99,12.99,24.99,49.99,3.99|EC:USD 1.99,3.99,6.99,12.99,24.99,49.99,3.99|EE:EUR 1.99,4.99,7.99,14.99,29.99,59.99,4.99|EG:EGP 119.99,249.99,399.99,799.99,1499.99,2999.99,249.99|ES:EUR 1.99,4.99,7.99,14.99,29.99,59.99,4.99|FI:EUR 1.99,4.99,7.99,14.99,29.99,59.99,4.99|FJ:USD 1.99,3.99,6.99,12.99,24.99,49.99,3.99|FM:USD 1.99,3.99,6.99,12.99,24.99,49.99,3.99|FR:EUR 1.99,4.99,7.99,14.99,29.99,59.99,4.99|GA:USD 1.99,3.99,6.99,12.99,24.99,49.99,3.99|GB:GBP 1.99,3.99,6.99,12.99,24.99,49.99,3.99|GD:USD 1.99,3.99,6.99,12.99,24.99,49.99,3.99|GE:USD 1.99,4.99,7.99,14.99,29.99,59.99,4.99|GH:USD 1.99,4.99,7.99,14.99,29.99,59.99,4.99|GM:USD 1.99,3.99,6.99,12.99,24.99,49.99,3.99|GR:EUR 1.99,4.99,7.99,14.99,29.99,59.99,4.99|GT:USD 1.99,3.99,6.99,12.99,24.99,49.99,3.99|GW:USD 1.99,3.99,6.99,12.99,24.99,49.99,3.99|GY:USD 1.99,3.99,6.99,12.99,24.99,49.99,3.99|HK:HKD 18,32,58,98,188,388,32|HN:USD 1.99,3.99,6.99,12.99,24.99,49.99,3.99|HR:EUR 1.99,4.99,7.99,14.99,29.99,59.99,4.99|HU:HUF 999,1790,2990,5990,9990,22990,1790|ID:IDR 39000,79000,149000,249000,499000,999000,79000|IE:EUR 1.99,4.99,7.99,14.99,29.99,59.99,4.99|IL:ILS 4.9,12.9,19.9,39.9,79.9,149.9,12.9|IN:INR 199,399,699,1299,2499,4999,399|IQ:USD 1.99,3.99,6.99,12.99,24.99,49.99,3.99|IS:USD 1.99,4.99,7.99,14.99,29.99,59.99,4.99|IT:EUR 1.99,4.99,7.99,14.99,29.99,59.99,4.99|JM:USD 1.99,3.99,6.99,12.99,24.99,49.99,3.99|JO:USD 1.99,3.99,6.99,12.99,24.99,49.99,3.99|JP:JPY 300,600,1100,2000,4000,8000,600|KE:USD 1.99,4.99,7.99,14.99,29.99,59.99,4.99|KG:USD 1.99,3.99,7.99,14.99,29.99,49.99,3.99|KH:USD 1.99,3.99,7.99,14.99,29.99,49.99,3.99|KN:USD 1.99,3.99,6.99,12.99,24.99,49.99,3.99|KR:KRW 3300,6600,11000,22000,44000,77000,6600|KW:USD 1.99,3.99,6.99,12.99,24.99,49.99,3.99|KY:USD 1.99,3.99,6.99,12.99,24.99,49.99,3.99|KZ:KZT 999,2490,3990,7990,14990,29990,2490|LA:USD 1.99,3.99,7.99,14.99,29.99,49.99,3.99|LB:USD 1.99,3.99,6.99,12.99,24.99,49.99,3.99|LC:USD 1.99,3.99,6.99,12.99,24.99,49.99,3.99|LK:USD 1.99,3.99,6.99,12.99,24.99,49.99,3.99|LR:USD 1.99,3.99,6.99,12.99,24.99,49.99,3.99|LT:EUR 1.99,4.99,7.99,14.99,29.99,59.99,4.99|LU:EUR 1.99,4.99,7.99,14.99,29.99,59.99,4.99|LV:EUR 1.99,4.99,7.99,14.99,29.99,59.99,4.99|LY:USD 1.99,3.99,6.99,12.99,24.99,49.99,3.99|MA:USD 1.99,4.99,7.99,14.99,29.99,59.99,4.99|MD:USD 1.99,4.99,7.99,14.99,29.99,59.99,4.99|ME:EUR 1.99,3.99,6.99,11.99,24.99,49.99,3.99|MG:USD 1.99,3.99,6.99,12.99,24.99,49.99,3.99|MK:USD 1.99,3.99,6.99,12.99,24.99,49.99,3.99|ML:USD 1.99,3.99,6.99,12.99,24.99,49.99,3.99|MM:USD 1.99,3.99,6.99,12.99,24.99,49.99,3.99|MN:USD 1.99,3.99,6.99,12.99,24.99,49.99,3.99|MO:USD 1.99,3.99,6.99,12.99,24.99,49.99,3.99|MR:USD 1.99,3.99,6.99,12.99,24.99,49.99,3.99|MS:USD 1.99,3.99,6.99,12.99,24.99,49.99,3.99|MT:EUR 1.99,4.99,7.99,14.99,29.99,59.99,4.99|MU:USD 1.99,4.99,7.99,14.99,29.99,59.99,4.99|MV:USD 1.99,3.99,6.99,12.99,24.99,49.99,3.99|MW:USD 1.99,3.99,6.99,12.99,24.99,49.99,3.99|MX:MXN 39,89,149,299,499,999,89|MY:MYR 9.9,19.9,29.9,59.9,119.9,229.9,19.9|MZ:USD 1.99,3.99,6.99,12.99,24.99,49.99,3.99|NA:USD 1.99,3.99,6.99,12.99,24.99,49.99,3.99|NE:USD 1.99,3.99,6.99,12.99,24.99,49.99,3.99|NG:NGN 3200,6900,9900,19900,39900,79900,6900|NI:USD 1.99,3.99,6.99,12.99,24.99,49.99,3.99|NL:EUR 1.99,4.99,7.99,14.99,29.99,59.99,4.99|NO:NOK 29,49,89,179,299,599,49|NP:USD 1.99,4.99,7.99,14.99,29.99,59.99,4.99|NR:USD 1.99,3.99,6.99,12.99,24.99,49.99,3.99|NZ:NZD 3.99,6.99,12.99,22.99,49.99,99.99,6.99|OM:USD 1.99,3.99,6.99,12.99,24.99,49.99,3.99|PA:USD 1.99,3.99,6.99,12.99,24.99,49.99,3.99|PE:PEN 9.9,17.9,29.9,59.9,99.9,229.9,17.9|PG:USD 1.99,3.99,6.99,12.99,24.99,49.99,3.99|PH:PHP 129,249,449,799,1490,2990,249|PK:PKR 500,1100,1900,3500,6900,12900,1100|PL:PLN 9.99,19.99,29.99,59.99,99.99,229.99,19.99|PT:EUR 1.99,4.99,7.99,14.99,29.99,59.99,4.99|PW:USD 1.99,3.99,6.99,12.99,24.99,49.99,3.99|PY:USD 1.99,3.99,6.99,12.99,24.99,49.99,3.99|QA:QAR 7.99,14.99,24.99,49.99,99.99,199.99,14.99|RO:RON 9.99,19.99,39.99,69.99,129.99,299.99,19.99|RS:EUR 1.99,4.99,7.99,14.99,29.99,59.99,4.99|RU:RUB 199,349,599,999,2290,4490,349|RW:USD 1.99,4.99,7.99,14.99,29.99,59.99,4.99|SA:SAR 9.99,17.99,29.99,59.99,99.99,199.99,17.99|SB:USD 1.99,3.99,6.99,12.99,24.99,49.99,3.99|SC:USD 1.99,3.99,6.99,12.99,24.99,49.99,3.99|SE:SEK 29,49,99,179,299,599,49|SG:SGD 2.98,5.98,9.98,19.98,34.98,69.98,5.98|SI:EUR 1.99,4.99,7.99,14.99,29.99,59.99,4.99|SK:EUR 1.99,4.99,7.99,14.99,29.99,59.99,4.99|SL:USD 1.99,3.99,6.99,12.99,24.99,49.99,3.99|SN:USD 1.99,4.99,7.99,14.99,29.99,59.99,4.99|SR:USD 1.99,3.99,7.99,14.99,29.99,49.99,3.99|ST:USD 1.99,3.99,6.99,12.99,24.99,49.99,3.99|SV:USD 1.99,3.99,6.99,12.99,24.99,49.99,3.99|SZ:USD 1.99,3.99,6.99,12.99,24.99,49.99,3.99|TC:USD 1.99,3.99,6.99,12.99,24.99,49.99,3.99|TD:USD 1.99,3.99,6.99,12.99,24.99,49.99,3.99|TH:THB 79,149,249,499,999,1990,149|TJ:USD 1.99,3.99,7.99,14.99,29.99,49.99,3.99|TM:USD 1.99,3.99,6.99,12.99,24.99,49.99,3.99|TN:USD 1.99,3.99,6.99,12.99,24.99,49.99,3.99|TO:USD 1.99,3.99,6.99,12.99,24.99,49.99,3.99|TR:TRY 119.99,249.99,399.99,799.99,1499.99,2999.99,249.99|TT:USD 1.99,3.99,6.99,12.99,24.99,49.99,3.99|TW:TWD 60,120,220,390,790,1490,120|TZ:TZS 5900,11900,19900,39900,69900,149900,11900|UA:USD 1.99,4.99,7.99,14.99,29.99,59.99,4.99|UG:USD 1.99,4.99,7.99,14.99,29.99,59.99,4.99|US:USD 1.99,3.99,6.99,12.99,24.99,49.99,3.99|UY:USD 1.99,3.99,6.99,12.99,24.99,49.99,3.99|UZ:USD 1.99,3.99,7.99,14.99,29.99,49.99,3.99|VC:USD 1.99,3.99,6.99,12.99,24.99,49.99,3.99|VE:USD 1.99,3.99,6.99,12.99,24.99,49.99,3.99|VG:USD 1.99,3.99,6.99,12.99,24.99,49.99,3.99|VN:VND 59000,119000,199000,399000,799000,1499000,119000|VU:USD 1.99,3.99,6.99,12.99,24.99,49.99,3.99|XK:EUR 1.99,4.99,7.99,14.99,29.99,59.99,4.99|YE:USD 1.99,3.99,6.99,12.99,24.99,49.99,3.99|ZA:ZAR 39.99,79.99,149.99,249.99,499.99,999.99,79.99|ZM:USD 1.99,4.99,7.99,14.99,29.99,59.99,4.99|ZW:USD 1.99,4.99,7.99,14.99,29.99,59.99,4.99';
  const TZ = 'Africa/Abidjan=CI|Africa/Accra=GH|Africa/Addis_Ababa=ET|Africa/Algiers=DZ|Africa/Asmara=ER|Africa/Asmera=ER|Africa/Bamako=ML|Africa/Bangui=CF|Africa/Banjul=GM|Africa/Bissau=GW|Africa/Blantyre=MW|Africa/Brazzaville=CG|Africa/Bujumbura=BI|Africa/Cairo=EG|Africa/Casablanca=MA|Africa/Ceuta=ES|Africa/Conakry=GN|Africa/Dakar=SN|Africa/Dar_es_Salaam=TZ|Africa/Djibouti=DJ|Africa/Douala=CM|Africa/El_Aaiun=EH|Africa/Freetown=SL|Africa/Gaborone=BW|Africa/Harare=ZW|Africa/Johannesburg=ZA|Africa/Juba=SS|Africa/Kampala=UG|Africa/Khartoum=SD|Africa/Kigali=RW|Africa/Kinshasa=CD|Africa/Lagos=NG|Africa/Libreville=GA|Africa/Lome=TG|Africa/Luanda=AO|Africa/Lubumbashi=CD|Africa/Lusaka=ZM|Africa/Malabo=GQ|Africa/Maputo=MZ|Africa/Maseru=LS|Africa/Mbabane=SZ|Africa/Mogadishu=SO|Africa/Monrovia=LR|Africa/Nairobi=KE|Africa/Ndjamena=TD|Africa/Niamey=NE|Africa/Nouakchott=MR|Africa/Ouagadougou=BF|Africa/Porto-Novo=BJ|Africa/Sao_Tome=ST|Africa/Timbuktu=ML|Africa/Tripoli=LY|Africa/Tunis=TN|Africa/Windhoek=NA|America/Adak=US|America/Anchorage=US|America/Anguilla=AI|America/Antigua=AG|America/Araguaina=BR|America/Argentina/Buenos_Aires=AR|America/Argentina/Catamarca=AR|America/Argentina/ComodRivadavia=AR|America/Argentina/Cordoba=AR|America/Argentina/Jujuy=AR|America/Argentina/La_Rioja=AR|America/Argentina/Mendoza=AR|America/Argentina/Rio_Gallegos=AR|America/Argentina/Salta=AR|America/Argentina/San_Juan=AR|America/Argentina/San_Luis=AR|America/Argentina/Tucuman=AR|America/Argentina/Ushuaia=AR|America/Aruba=AW|America/Asuncion=PY|America/Atikokan=CA|America/Atka=US|America/Bahia=BR|America/Bahia_Banderas=MX|America/Barbados=BB|America/Belem=BR|America/Belize=BZ|America/Blanc-Sablon=CA|America/Boa_Vista=BR|America/Bogota=CO|America/Boise=US|America/Buenos_Aires=AR|America/Cambridge_Bay=CA|America/Campo_Grande=BR|America/Cancun=MX|America/Caracas=VE|America/Catamarca=AR|America/Cayenne=GF|America/Cayman=KY|America/Chicago=US|America/Chihuahua=MX|America/Ciudad_Juarez=MX|America/Coral_Harbour=CA|America/Cordoba=AR|America/Costa_Rica=CR|America/Coyhaique=CL|America/Creston=CA|America/Cuiaba=BR|America/Curacao=CW|America/Danmarkshavn=GL|America/Dawson=CA|America/Dawson_Creek=CA|America/Denver=US|America/Detroit=US|America/Dominica=DM|America/Edmonton=CA|America/Eirunepe=BR|America/El_Salvador=SV|America/Ensenada=MX|America/Fort_Nelson=CA|America/Fort_Wayne=US|America/Fortaleza=BR|America/Glace_Bay=CA|America/Godthab=GL|America/Goose_Bay=CA|America/Grand_Turk=TC|America/Grenada=GD|America/Guadeloupe=GP|America/Guatemala=GT|America/Guayaquil=EC|America/Guyana=GY|America/Halifax=CA|America/Havana=CU|America/Hermosillo=MX|America/Indiana/Indianapolis=US|America/Indiana/Knox=US|America/Indiana/Marengo=US|America/Indiana/Petersburg=US|America/Indiana/Tell_City=US|America/Indiana/Vevay=US|America/Indiana/Vincennes=US|America/Indiana/Winamac=US|America/Indianapolis=US|America/Inuvik=CA|America/Iqaluit=CA|America/Jamaica=JM|America/Jujuy=AR|America/Juneau=US|America/Kentucky/Louisville=US|America/Kentucky/Monticello=US|America/Knox_IN=US|America/Kralendijk=CW|America/La_Paz=BO|America/Lima=PE|America/Los_Angeles=US|America/Louisville=US|America/Lower_Princes=CW|America/Maceio=BR|America/Managua=NI|America/Manaus=BR|America/Marigot=TT|America/Martinique=MQ|America/Matamoros=MX|America/Mazatlan=MX|America/Mendoza=AR|America/Menominee=US|America/Merida=MX|America/Metlakatla=US|America/Mexico_City=MX|America/Miquelon=PM|America/Moncton=CA|America/Monterrey=MX|America/Montevideo=UY|America/Montreal=CA|America/Montserrat=MS|America/Nassau=BS|America/New_York=US|America/Nipigon=CA|America/Nome=US|America/Noronha=BR|America/North_Dakota/Beulah=US|America/North_Dakota/Center=US|America/North_Dakota/New_Salem=US|America/Nuuk=GL|America/Ojinaga=MX|America/Panama=PA|America/Pangnirtung=CA|America/Paramaribo=SR|America/Phoenix=US|America/Port-au-Prince=HT|America/Port_of_Spain=TT|America/Porto_Acre=BR|America/Porto_Velho=BR|America/Puerto_Rico=PR|America/Punta_Arenas=CL|America/Rainy_River=CA|America/Rankin_Inlet=CA|America/Recife=BR|America/Regina=CA|America/Resolute=CA|America/Rio_Branco=BR|America/Rosario=AR|America/Santa_Isabel=MX|America/Santarem=BR|America/Santiago=CL|America/Santo_Domingo=DO|America/Sao_Paulo=BR|America/Scoresbysund=GL|America/Shiprock=US|America/Sitka=US|America/St_Barthelemy=TT|America/St_Johns=CA|America/St_Kitts=KN|America/St_Lucia=LC|America/St_Thomas=VI|America/St_Vincent=VC|America/Swift_Current=CA|America/Tegucigalpa=HN|America/Thule=GL|America/Thunder_Bay=CA|America/Tijuana=MX|America/Toronto=CA|America/Tortola=VG|America/Vancouver=CA|America/Virgin=VI|America/Whitehorse=CA|America/Winnipeg=CA|America/Yakutat=US|America/Yellowknife=CA|Antarctica/Casey=AQ|Antarctica/Davis=AQ|Antarctica/DumontDUrville=AQ|Antarctica/Macquarie=AU|Antarctica/Mawson=AQ|Antarctica/McMurdo=AQ|Antarctica/Palmer=AQ|Antarctica/Rothera=AQ|Antarctica/South_Pole=AQ|Antarctica/Syowa=AQ|Antarctica/Troll=AQ|Antarctica/Vostok=AQ|Arctic/Longyearbyen=NO|Asia/Aden=YE|Asia/Almaty=KZ|Asia/Amman=JO|Asia/Anadyr=RU|Asia/Aqtau=KZ|Asia/Aqtobe=KZ|Asia/Ashgabat=TM|Asia/Ashkhabad=TM|Asia/Atyrau=KZ|Asia/Baghdad=IQ|Asia/Bahrain=BH|Asia/Baku=AZ|Asia/Bangkok=TH|Asia/Barnaul=RU|Asia/Beirut=LB|Asia/Bishkek=KG|Asia/Brunei=BN|Asia/Calcutta=IN|Asia/Chita=RU|Asia/Choibalsan=MN|Asia/Chongqing=CN|Asia/Chungking=CN|Asia/Colombo=LK|Asia/Dacca=BD|Asia/Damascus=SY|Asia/Dhaka=BD|Asia/Dili=TL|Asia/Dubai=AE|Asia/Dushanbe=TJ|Asia/Famagusta=CY|Asia/Gaza=PS|Asia/Harbin=CN|Asia/Hebron=PS|Asia/Ho_Chi_Minh=VN|Asia/Hong_Kong=HK|Asia/Hovd=MN|Asia/Irkutsk=RU|Asia/Istanbul=TR|Asia/Jakarta=ID|Asia/Jayapura=ID|Asia/Jerusalem=IL|Asia/Kabul=AF|Asia/Kamchatka=RU|Asia/Karachi=PK|Asia/Kashgar=CN|Asia/Kathmandu=NP|Asia/Katmandu=NP|Asia/Khandyga=RU|Asia/Kolkata=IN|Asia/Krasnoyarsk=RU|Asia/Kuala_Lumpur=MY|Asia/Kuching=MY|Asia/Kuwait=KW|Asia/Macao=MO|Asia/Macau=MO|Asia/Magadan=RU|Asia/Makassar=ID|Asia/Manila=PH|Asia/Muscat=OM|Asia/Nicosia=CY|Asia/Novokuznetsk=RU|Asia/Novosibirsk=RU|Asia/Omsk=RU|Asia/Oral=KZ|Asia/Phnom_Penh=KH|Asia/Pontianak=ID|Asia/Pyongyang=KP|Asia/Qatar=QA|Asia/Qostanay=KZ|Asia/Qyzylorda=KZ|Asia/Rangoon=MM|Asia/Riyadh=SA|Asia/Saigon=VN|Asia/Sakhalin=RU|Asia/Samarkand=UZ|Asia/Seoul=KR|Asia/Shanghai=CN|Asia/Singapore=SG|Asia/Srednekolymsk=RU|Asia/Taipei=TW|Asia/Tashkent=UZ|Asia/Tbilisi=GE|Asia/Tehran=IR|Asia/Tel_Aviv=IL|Asia/Thimbu=BT|Asia/Thimphu=BT|Asia/Tokyo=JP|Asia/Tomsk=RU|Asia/Ujung_Pandang=ID|Asia/Ulaanbaatar=MN|Asia/Ulan_Bator=MN|Asia/Urumqi=CN|Asia/Ust-Nera=RU|Asia/Vientiane=LA|Asia/Vladivostok=RU|Asia/Yakutsk=RU|Asia/Yangon=MM|Asia/Yekaterinburg=RU|Asia/Yerevan=AM|Atlantic/Azores=PT|Atlantic/Bermuda=BM|Atlantic/Canary=ES|Atlantic/Cape_Verde=CV|Atlantic/Faeroe=FO|Atlantic/Faroe=FO|Atlantic/Jan_Mayen=NO|Atlantic/Madeira=PT|Atlantic/Reykjavik=IS|Atlantic/South_Georgia=GS|Atlantic/St_Helena=SH|Atlantic/Stanley=FK|Australia/ACT=AU|Australia/Adelaide=AU|Australia/Brisbane=AU|Australia/Broken_Hill=AU|Australia/Canberra=AU|Australia/Currie=AU|Australia/Darwin=AU|Australia/Eucla=AU|Australia/Hobart=AU|Australia/LHI=AU|Australia/Lindeman=AU|Australia/Lord_Howe=AU|Australia/Melbourne=AU|Australia/NSW=AU|Australia/North=AU|Australia/Perth=AU|Australia/Queensland=AU|Australia/South=AU|Australia/Sydney=AU|Australia/Tasmania=AU|Australia/Victoria=AU|Australia/West=AU|Australia/Yancowinna=AU|Brazil/Acre=BR|Brazil/DeNoronha=BR|Brazil/East=BR|Brazil/West=BR|CET=BE|CST6CDT=US|Canada/Atlantic=CA|Canada/Central=CA|Canada/Eastern=CA|Canada/Mountain=CA|Canada/Newfoundland=CA|Canada/Pacific=CA|Canada/Saskatchewan=CA|Canada/Yukon=CA|Chile/Continental=CL|Chile/EasterIsland=CL|Cuba=CU|EET=GR|EST=PA|EST5EDT=US|Egypt=EG|Eire=IE|Europe/Amsterdam=NL|Europe/Andorra=AD|Europe/Astrakhan=RU|Europe/Athens=GR|Europe/Belfast=GB|Europe/Belgrade=RS|Europe/Berlin=DE|Europe/Bratislava=CZ|Europe/Brussels=BE|Europe/Bucharest=RO|Europe/Budapest=HU|Europe/Busingen=CH|Europe/Chisinau=MD|Europe/Copenhagen=DK|Europe/Dublin=IE|Europe/Gibraltar=GI|Europe/Guernsey=GG|Europe/Helsinki=FI|Europe/Isle_of_Man=IM|Europe/Istanbul=TR|Europe/Jersey=JE|Europe/Kaliningrad=RU|Europe/Kiev=UA|Europe/Kirov=RU|Europe/Kyiv=UA|Europe/Lisbon=PT|Europe/Ljubljana=SI|Europe/London=GB|Europe/Luxembourg=LU|Europe/Madrid=ES|Europe/Malta=MT|Europe/Mariehamn=FI|Europe/Minsk=BY|Europe/Monaco=MC|Europe/Moscow=RU|Europe/Nicosia=CY|Europe/Oslo=NO|Europe/Paris=FR|Europe/Podgorica=RS|Europe/Prague=CZ|Europe/Riga=LV|Europe/Rome=IT|Europe/Samara=RU|Europe/San_Marino=IT|Europe/Sarajevo=BA|Europe/Saratov=RU|Europe/Simferopol=UA|Europe/Skopje=MK|Europe/Sofia=BG|Europe/Stockholm=SE|Europe/Tallinn=EE|Europe/Tirane=AL|Europe/Tiraspol=MD|Europe/Ulyanovsk=RU|Europe/Uzhgorod=UA|Europe/Vaduz=LI|Europe/Vatican=IT|Europe/Vienna=AT|Europe/Vilnius=LT|Europe/Volgograd=RU|Europe/Warsaw=PL|Europe/Zagreb=HR|Europe/Zaporozhye=UA|Europe/Zurich=CH|GB=GB|GB-Eire=GB|HST=US|Hongkong=HK|Iceland=IS|Indian/Antananarivo=MG|Indian/Chagos=IO|Indian/Christmas=CX|Indian/Cocos=CC|Indian/Comoro=KM|Indian/Kerguelen=TF|Indian/Mahe=SC|Indian/Maldives=MV|Indian/Mauritius=MU|Indian/Mayotte=YT|Indian/Reunion=RE|Iran=IR|Israel=IL|Jamaica=JM|Japan=JP|Kwajalein=MH|Libya=LY|MET=BE|MST=US|MST7MDT=US|Mexico/BajaNorte=MX|Mexico/BajaSur=MX|Mexico/General=MX|NZ=NZ|NZ-CHAT=NZ|Navajo=US|PRC=CN|PST8PDT=US|Pacific/Apia=WS|Pacific/Auckland=NZ|Pacific/Bougainville=PG|Pacific/Chatham=NZ|Pacific/Chuuk=FM|Pacific/Easter=CL|Pacific/Efate=VU|Pacific/Enderbury=KI|Pacific/Fakaofo=TK|Pacific/Fiji=FJ|Pacific/Funafuti=TV|Pacific/Galapagos=EC|Pacific/Gambier=PF|Pacific/Guadalcanal=SB|Pacific/Guam=GU|Pacific/Honolulu=US|Pacific/Johnston=US|Pacific/Kanton=KI|Pacific/Kiritimati=KI|Pacific/Kosrae=FM|Pacific/Kwajalein=MH|Pacific/Majuro=MH|Pacific/Marquesas=PF|Pacific/Midway=UM|Pacific/Nauru=NR|Pacific/Niue=NU|Pacific/Norfolk=NF|Pacific/Noumea=NC|Pacific/Pago_Pago=AS|Pacific/Palau=PW|Pacific/Pitcairn=PN|Pacific/Pohnpei=FM|Pacific/Ponape=FM|Pacific/Port_Moresby=PG|Pacific/Rarotonga=CK|Pacific/Saipan=MP|Pacific/Samoa=AS|Pacific/Tahiti=PF|Pacific/Tarawa=KI|Pacific/Tongatapu=TO|Pacific/Truk=FM|Pacific/Wake=UM|Pacific/Wallis=WF|Pacific/Yap=FM|Poland=PL|Portugal=PT|ROC=TW|ROK=KR|Singapore=SG|Turkey=TR|US/Alaska=US|US/Aleutian=US|US/Arizona=US|US/Central=US|US/East-Indiana=US|US/Eastern=US|US/Hawaii=US|US/Indiana-Starke=US|US/Michigan=US|US/Mountain=US|US/Pacific=US|US/Samoa=AS|W-SU=RU|WET=PT';
  // Pays et territoires en euros absents de la table : ils paient le tarif France.
  const EURO = ['AD', 'MC', 'SM', 'VA', 'ME', 'GP', 'MQ', 'GF', 'RE', 'YT', 'BL', 'MF', 'PM', 'AX', 'TF'];
  const PENDING = '…';

  const table = {};
  TABLE.split('|').forEach(row => {
    const sp = row.indexOf(' '), head = row.slice(0, sp), vals = row.slice(sp + 1).split(',');
    const cc = head.slice(0, 2), cur = head.slice(3), p = {};
    SKUS.forEach((s, i) => { p[s] = Number(vals[i]); });
    table[cc] = { cur, p };
  });
  const tzMap = {};
  TZ.split('|').forEach(x => { const i = x.indexOf('='); tzMap[x.slice(0, i)] = x.slice(i + 1); });

  const A3 = {};
  // codes à 3 lettres (storefront Apple) -> 2 lettres, seulement pour les pays utiles
  const ISO3 = 'FRA:FR USA:US GBR:GB DEU:DE ESP:ES ITA:IT NLD:NL PRT:PT BEL:BE CHE:CH CAN:CA AUS:AU JPN:JP BRA:BR MEX:MX IND:IN SAU:SA ARE:AE MAR:MA DZA:DZ TUN:TN TUR:TR POL:PL SWE:SE NOR:NO DNK:DK KOR:KR CHN:CN RUS:RU ZAF:ZA IRL:IE AUT:AT GRC:GR FIN:FI CZE:CZ HUN:HU ROU:RO ISR:IL NZL:NZ SGP:SG HKG:HK TWN:TW THA:TH IDN:ID MYS:MY PHL:PH VNM:VN EGY:EG QAT:QA KWT:KW ARG:AR CHL:CL COL:CO PER:PE UKR:UA LUX:LU HRV:HR BGR:BG SRB:RS SVK:SK SVN:SI LTU:LT LVA:LV EST:EE CYP:CY MLT:MT ISL:IS PAK:PK BGD:BD NGA:NG KEN:KE';
  ISO3.split(' ').forEach(x => { const [a, b] = x.split(':'); A3[a] = b; });

  function normCountry(c) {
    if (!c) return null;
    c = String(c).trim().toUpperCase();
    if (/^[A-Z]{2}$/.test(c)) return c;
    if (/^[A-Z]{3}$/.test(c)) return A3[c] || null;
    return null;
  }

  // ---- Prix Google Play pour Android ----
  // Inactif tant que GOOGLE_PLAY_PRICES vaut null : Android affiche alors les prix App Store.
  // Format attendu : { "gems_250": { "FR": { "currency": "EUR", "price": 1.99 }, "US": { "currency": "USD", "price": 1.99 } }, ... }
  // productId : un des 7 SKUS ; countryCode : ISO 3166-1 alpha-2 ; price : nombre dans l'unité principale de la devise.
  const GOOGLE_PLAY_PRICES = null; /* GOOGLE_PLAY_PRICES */

  function isAndroidPlayer() {
    try {
      if (window.AndroidBilling || window.AndroidAuth) return true;
      if (window.IOSBilling || (window.webkit && window.webkit.messageHandlers && window.webkit.messageHandlers.iosBilling)) return false;
      return /Android/i.test(navigator.userAgent || '');
    } catch (e) { return false; }
  }
  function googlePlayPrice(sku, country) {
    if (!GOOGLE_PLAY_PRICES || !country || !isAndroidPlayer()) return null;
    const products = GOOGLE_PLAY_PRICES[sku];
    const e = products && Object.prototype.hasOwnProperty.call(products, country) ? products[country] : null;
    if (!e || typeof e.price !== 'number' || !isFinite(e.price) || e.price < 0 || !/^[A-Z]{3}$/.test(e.currency || '')) return null;
    return { text: format(e.price, e.currency, country), source: 'google-play', country, currency: e.currency };
  }

  // ---- 1) prix fourni par le pont natif ----
  let native = {}; // sku -> texte
  let nativeCountry = null;
  function priceText(v) {
    if (v == null) return '';
    if (typeof v === 'object') {
      const o = v.oneTimePurchaseOfferDetails || v;
      v = o.displayPrice || o.localizedPrice || o.formattedPrice || o.priceString || o.price || '';
    }
    v = String(v).trim();
    // un prix localisé contient un chiffre ET un symbole ou code de devise
    return /\d/.test(v) && /[^\d\s.,\u00a0\u202f]/.test(v) && v.length <= 24 ? v : '';
  }
  function absorb(data) {
    if (!data) return false;
    if (typeof data === 'string') { try { data = JSON.parse(data); } catch (e) { return false; } }
    let changed = false;
    const cc = normCountry(data.country || data.countryCode || data.storefront || data.storefrontCountry);
    if (cc && cc !== nativeCountry) { nativeCountry = cc; changed = true; }
    let list = data.products || data.prices || data;
    if (Array.isArray(list)) {
      list.forEach(it => {
        if (!it) return;
        const sku = it.sku || it.productId || it.id || it.productIdentifier;
        const t = priceText(it);
        if (SKUS.includes(sku) && t && native[sku] !== t) { native[sku] = t; changed = true; }
      });
    } else if (list && typeof list === 'object') {
      SKUS.forEach(sku => {
        const t = priceText(list[sku]);
        if (t && native[sku] !== t) { native[sku] = t; changed = true; }
      });
    }
    return changed;
  }
  function bridges() {
    return [window.IOSBilling, window.AndroidBilling, window.ZakiStorePrices].filter(b => b && (typeof b === 'object' || typeof b === 'function'));
  }
  function readBridges() {
    bridges().forEach(b => {
      try { if (b.prices) absorb(b.prices); } catch (e) {}
      try { if (b.products) absorb(b.products); } catch (e) {}
      try { const cc = normCountry(b.country || b.countryCode || b.storefront); if (cc) nativeCountry = cc; } catch (e) {}
      ['getPrices', 'getProducts'].forEach(fn => {
        try {
          if (typeof b[fn] !== 'function') return;
          const r = b[fn]();
          if (r && typeof r.then === 'function') r.then(d => { if (absorb(d)) apply(); }).catch(() => {});
          else if (r != null) absorb(r);
        } catch (e) {}
      });
    });
    try { if (window.ZakiStorePrices && typeof window.ZakiStorePrices !== 'function') absorb(window.ZakiStorePrices); } catch (e) {}
  }
  // Le pont natif peut aussi prévenir le jeu : window.onZakiPrices({country:'US', prices:{gems_250:'$1.99', ...}})
  const prevCb = window.onZakiPrices;
  window.onZakiPrices = data => { try { if (typeof prevCb === 'function') prevCb(data); } catch (e) {} if (absorb(data)) apply(); };

  // ---- 2) pays de l'appareil ----
  function tzCountry() {
    try {
      const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
      if (tz && tzMap[tz]) return tzMap[tz];
    } catch (e) {}
    return null;
  }
  function localeCountry() {
    const list = [];
    try {
      if (Array.isArray(navigator.languages)) list.push(...navigator.languages);
      if (navigator.language) list.push(navigator.language);
    } catch (e) {}
    for (const l of list) {
      const m = String(l || '').replace(/_/g, '-').match(/^[A-Za-z]{2,3}-([A-Za-z]{2}|\d{3})(?:-|$)/);
      if (m) { const c = normCountry(m[1]); if (c) return c; }
    }
    return null;
  }
  function deviceCountry() { return nativeCountry || tzCountry() || localeCountry(); }

  function uiLang() {
    try { if (window.__zakiI18n && window.__zakiI18n.getLang) return window.__zakiI18n.getLang(); } catch (e) {}
    return 'fr';
  }
  function format(amount, cur, country) {
    // l'arabe ajoute des marques de sens et des codes (JP¥, US$) : on garde la mise en forme anglaise, lisible en RTL
    const ui = uiLang(), lang = ui === 'ar' ? 'en' : ui;
    const loc = country ? lang + '-' + country : lang;
    try {
      return new Intl.NumberFormat(loc, { style: 'currency', currency: cur, numberingSystem: 'latn' }).format(amount).replace(/[\u00a0\u202f]/g, ' ').replace(/[\u200e\u200f\u061c]/g, '');
    } catch (e) {
      try { return new Intl.NumberFormat(lang, { style: 'currency', currency: cur }).format(amount); } catch (e2) { return amount + ' ' + cur; }
    }
  }

  function info(sku) {
    if (!SKUS.includes(sku)) return null;
    if (native[sku]) return { text: native[sku], source: 'native' };
    const c = deviceCountry();
    const google = googlePlayPrice(sku, c);
    if (google) return google;
    let row = c && table[c], key = c;
    if (!row && c && EURO.includes(c)) { row = table.FR; key = 'FR'; }
    if (!row && !c) { row = table.FR; key = 'FR'; } // dernier recours : pays inconnu
    if (!row) return { text: PENDING, source: 'unknown', country: c };
    return { text: format(row.p[sku], row.cur, key), source: nativeCountry ? 'bridge-country' : 'table', country: c, currency: row.cur };
  }
  function label(sku) { const i = info(sku); return i ? i.text : ''; }

  // ---- affichage ----
  function fit(btn) {
    btn.style.fontSize = '';
    try {
      if (btn.scrollWidth > btn.clientWidth + 1 && btn.clientWidth > 0) {
        const base = parseFloat(getComputedStyle(btn).fontSize);
        btn.style.fontSize = Math.max(8, base * btn.clientWidth / btn.scrollWidth * 0.96) + 'px';
      }
    } catch (e) {}
  }
  function setText(btn, txt) {
    if (!btn) return;
    if (btn.textContent !== txt) btn.textContent = txt;
    fit(btn);
  }
  function apply() {
    readBridges();
    SKUS.slice(0, 6).forEach((sku, i) => {
      const b = document.getElementById('shGb' + i) || (document.getElementById('shG' + i) && document.getElementById('shG' + i).querySelector('button'));
      setText(b, label(sku));
    });
    const pb = document.getElementById('passPrem');
    if (pb && !pb.classList.contains('on')) {
      const txt = 'ACTIVER  ' + label('pass_premium');
      if (pb.textContent !== txt) pb.textContent = txt;
      fit(pb);
    }
  }

  window.ZakiPrices = { label, info, apply, country: deviceCountry, skus: SKUS };

  // Le Passe recrée son bouton à chaque affichage : on réapplique après coup.
  const start = () => {
    apply();
    const root = document.getElementById('pass') || document.body;
    new MutationObserver(() => {
      const pb = document.getElementById('passPrem');
      if (pb && !pb.classList.contains('on') && !pb.textContent.includes(label('pass_premium'))) apply();
    }).observe(root, { childList: true, subtree: true });
    // la fiche d'info du Passe est créée à l'ouverture
    if (window.__zakiI18n && window.__zakiI18n.onChange) window.__zakiI18n.onChange(() => setTimeout(apply, 0));
    window.addEventListener('resize', () => apply());
    // certains ponts chargent leurs produits après la page
    [800, 2500, 6000].forEach(ms => setTimeout(apply, ms));
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
