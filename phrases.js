/* Manglish Live offline phrasebook.
   One phrase per line:  category | English | phrase in the language's own script | optional hand-checked romanised spelling
   The romanised (Manglish, Tanglish, Hinglish, Tenglish) spelling is worked out by the app unless the 4th field is given. */
window.PHRASE_CATS = [
  ['basics', 'Basics'], ['people', 'People & family'], ['food', 'Food & drink'], ['shop', 'Shopping'],
  ['travel', 'Getting around'], ['places', 'Places & directions'], ['stay', 'Hotel & home stay'],
  ['time', 'Time & days'], ['numbers', 'Numbers & money'], ['health', 'Health & emergency'],
  ['phone', 'Phone & photos'], ['chat', 'Small talk & feelings']
];
window.PHRASES = {
ml: `
basics|Hello|നമസ്കാരം
basics|Thank you|നന്ദി
basics|Thank you very much|വളരെ നന്ദി
basics|Yes|അതെ
basics|No (it isn't)|അല്ല
basics|No / there isn't|ഇല്ല
basics|Okay / right|ശരി
basics|Sorry|ക്ഷമിക്കണം
basics|Excuse me (to a man)|ചേട്ടാ
basics|Excuse me (to a woman)|ചേച്ചീ
basics|No problem|കുഴപ്പമില്ല
basics|It's alright / never mind|സാരമില്ല
basics|I don't understand|എനിക്ക് മനസ്സിലായില്ല
basics|I understand|എനിക്ക് മനസ്സിലായി
basics|Please speak slowly|പതുക്കെ പറയൂ
basics|Can you say that again?|ഒന്നുകൂടി പറയാമോ?
basics|I don't know Malayalam|എനിക്ക് മലയാളം അറിയില്ല
basics|I know a little Malayalam|എനിക്ക് കുറച്ച് മലയാളം അറിയാം
basics|Do you know English?|ഇംഗ്ലീഷ് അറിയാമോ?|English ariyaamo?
basics|What does this mean?|ഇതിന്റെ അർത്ഥം എന്താണ്?
basics|How do you say this in Malayalam?|ഇത് മലയാളത്തിൽ എങ്ങനെ പറയും?
basics|Wait a minute|ഒരു മിനിറ്റ്
basics|Enough|മതി
basics|I want this|എനിക്ക് ഇത് വേണം
basics|I don't want it|എനിക്ക് വേണ്ട
basics|Good|നല്ലത്
basics|Very good|വളരെ നല്ലത്
basics|Is that so? / Really?|ആണോ?
basics|What?|എന്താ?
basics|Where?|എവിടെ?
basics|When?|എപ്പോൾ?
basics|Who?|ആര്?
basics|Why?|എന്തിനാ?
basics|How?|എങ്ങനെ?
basics|How much? / How many?|എത്ര?
basics|Which one?|ഏതാ?
basics|A little|കുറച്ച്
basics|A lot|ഒരുപാട്
people|How are you?|സുഖമാണോ?
people|I'm fine|സുഖമാണ്
people|What is your name?|നിങ്ങളുടെ പേരെന്താ?
people|My name is …|എന്റെ പേര് …
people|Nice to meet you|കണ്ടതിൽ സന്തോഷം
people|Where are you from?|നിങ്ങൾ എവിടെ നിന്നാണ്?
people|I'm from Australia|ഞാൻ ഓസ്ട്രേലിയയിൽ നിന്നാണ്|njaan Australiayil ninnaanu
people|This is my wife|ഇത് എന്റെ ഭാര്യയാണ്
people|This is my husband|ഇത് എന്റെ ഭർത്താവാണ്
people|This is my daughter|ഇത് എന്റെ മകളാണ്
people|This is my son|ഇത് എന്റെ മകനാണ്
people|How many children do you have?|നിങ്ങൾക്ക് എത്ര മക്കളുണ്ട്?
people|Have you eaten?|ഭക്ഷണം കഴിച്ചോ?
people|I have eaten|ഞാൻ കഴിച്ചു
people|What do you do for work?|എന്താണ് ജോലി?
people|Come in|അകത്തേക്ക് വരൂ
people|Please sit|ഇരിക്കൂ
people|See you later|പിന്നെ കാണാം
people|Bye (I'll go and come back)|പോയിട്ട് വരാം
people|Take care|ശ്രദ്ധിക്കണേ
people|Happy birthday|ജന്മദിനാശംസകൾ
people|Congratulations|അഭിനന്ദനങ്ങൾ
people|Merry Christmas|ക്രിസ്മസ് ആശംസകൾ|Christmas aashamsakal
people|Happy New Year|പുതുവത്സരാശംസകൾ
people|Mother|അമ്മ
people|Father|അച്ഛൻ
people|Elder brother|ചേട്ടൻ
people|Elder sister|ചേച്ചി
people|Younger brother|അനിയൻ
people|Younger sister|അനിയത്തി
people|Grandmother|അമ്മൂമ്മ
people|Grandfather|അപ്പൂപ്പൻ
people|Child|കുട്ടി
people|Friend|കൂട്ടുകാരൻ
food|I'm hungry|എനിക്ക് വിശക്കുന്നു
food|I'm thirsty|എനിക്ക് ദാഹിക്കുന്നു
food|Water|വെള്ളം
food|Boiled drinking water|തിളപ്പിച്ച വെള്ളം
food|Tea|ചായ
food|Coffee|കാപ്പി
food|Black tea|കട്ടൻ ചായ
food|Tea without sugar|പഞ്ചസാര ഇല്ലാതെ ചായ
food|Give me one tea|ഒരു ചായ തരൂ
food|Rice (cooked)|ചോറ്
food|Fish|മീൻ
food|Chicken|ചിക്കൻ
food|Egg|മുട്ട
food|Vegetables|പച്ചക്കറി
food|Banana|പഴം
food|Coconut|തേങ്ങ
food|Milk|പാൽ
food|Sugar|പഞ്ചസാര
food|Salt|ഉപ്പ്
food|Not spicy|എരിവ് വേണ്ട
food|Only a little spicy|എരിവ് കുറച്ച് മതി
food|I'm vegetarian|ഞാൻ വെജിറ്റേറിയൻ ആണ്|njaan vegetarian aanu
food|Very tasty|നല്ല രുചി
food|The food is really good|ഭക്ഷണം വളരെ നന്നായിട്ടുണ്ട്
food|A little more, please|കുറച്ചുകൂടി തരൂ
food|That's enough, thank you|മതി, നന്ദി
food|What's good here?|ഇവിടെ എന്താണ് നല്ലത്?
food|The bill, please|ബിൽ തരൂ
food|Can I have a spoon?|ഒരു സ്പൂൺ തരാമോ?
food|Where can I wash my hands?|കൈ കഴുകാൻ എവിടെയാണ്?
food|Pack it to take away|പാർസൽ ആക്കി തരൂ
food|Breakfast|പ്രാതൽ
food|Lunch|ഉച്ചഭക്ഷണം
food|Dinner|അത്താഴം
shop|How much is this?|ഇതിന് എത്ര രൂപയാണ്?
shop|Too expensive|വില കൂടുതലാണ്
shop|Can you reduce it a bit?|കുറച്ച് കുറയ്ക്കാമോ?
shop|What's the final price?|അവസാന വില എത്രയാ?
shop|I'll take this|ഞാൻ ഇത് എടുക്കാം
shop|I don't want this|ഇത് വേണ്ട
shop|Just looking|വെറുതെ നോക്കുകയാണ്
shop|Do you have a bigger size?|വലിയ സൈസ് ഉണ്ടോ?
shop|Do you have a smaller size?|ചെറിയ സൈസ് ഉണ്ടോ?
shop|Do you have another colour?|വേറെ കളർ ഉണ്ടോ?
shop|Do you take cards?|കാർഡ് എടുക്കുമോ?
shop|Can I pay by GPay / UPI?|ജിപേ ചെയ്യാമോ?|GPay cheyyaamo?
shop|I'll pay cash|ക്യാഷ് തരാം
shop|Give me the change|ബാക്കി തരൂ
shop|Is the shop open?|കട തുറന്നിട്ടുണ്ടോ?
shop|What time do you close?|എപ്പോഴാണ് അടയ്ക്കുന്നത്?
travel|Will you go to …?|… പോകുമോ?
travel|How much to go there?|അവിടെ പോകാൻ എത്രയാകും?
travel|Put the meter on, please|മീറ്റർ ഇട്ടോളൂ
travel|Stop here|ഇവിടെ നിർത്തൂ
travel|Go slowly|പതുക്കെ പോകൂ
travel|Turn left|ഇടത്തോട്ട് തിരിയൂ
travel|Turn right|വലത്തോട്ട് തിരിയൂ
travel|Go straight|നേരെ പോകൂ
travel|Wait here|ഇവിടെ കാത്തുനിൽക്കൂ
travel|I'll come back in ten minutes|പത്ത് മിനിറ്റിൽ ഞാൻ തിരിച്ചുവരാം
travel|Where is the bus stand?|ബസ് സ്റ്റാൻഡ് എവിടെയാണ്?
travel|Where is the railway station?|റെയിൽവേ സ്റ്റേഷൻ എവിടെയാണ്?
travel|Which bus goes to …?|… പോകുന്ന ബസ് ഏതാണ്?
travel|Does this bus go to …?|ഈ ബസ് … പോകുമോ?
travel|When will the bus come?|ബസ് എപ്പോൾ വരും?
travel|Is it far?|ദൂരെയാണോ?
travel|Is it near?|അടുത്താണോ?
travel|How long will it take?|എത്ര സമയം എടുക്കും?
travel|Can you call a taxi?|ഒരു ടാക്സി വിളിക്കാമോ?
travel|Auto rickshaw|ഓട്ടോ
travel|Airport|എയർപോർട്ട്|airport
places|Where is the toilet?|ടോയ്‌ലറ്റ് എവിടെയാണ്?|toilet evideyaanu?
places|Where is the hospital?|ആശുപത്രി എവിടെയാണ്?
places|Where is the church?|പള്ളി എവിടെയാണ്?
places|Where is the temple?|അമ്പലം എവിടെയാണ്?
places|Where is the beach?|ബീച്ച് എവിടെയാണ്?|beach evideyaanu?
places|Where is an ATM?|എടിഎം എവിടെയാണ്?|ATM evideyaanu?
places|Where is a pharmacy?|മെഡിക്കൽ ഷോപ്പ് എവിടെയാണ്?
places|I'm lost|എനിക്ക് വഴി തെറ്റി
places|Can you show me the way?|വഴി കാണിച്ചു തരാമോ?
places|Here|ഇവിടെ
places|There|അവിടെ
places|Left|ഇടത്
places|Right|വലത്
places|Straight ahead|നേരെ
places|Near|അടുത്ത്
places|Far|ദൂരെ
places|In front|മുന്നിൽ
places|Behind|പിന്നിൽ
places|House|വീട്
stay|Do you have a room?|മുറി ഒഴിവുണ്ടോ?
stay|For two nights|രണ്ട് രാത്രിക്ക്
stay|How much for one night?|ഒരു രാത്രിക്ക് എത്രയാ?
stay|Is there AC?|എസി ഉണ്ടോ?|AC undo?
stay|Is there Wi-Fi?|വൈഫൈ ഉണ്ടോ?|wifi undo?
stay|What's the Wi-Fi password?|വൈഫൈ പാസ്‌വേഡ് എന്താണ്?|wifi password enthaanu?
stay|There's no hot water|ചൂടുവെള്ളം വരുന്നില്ല
stay|The fan isn't working|ഫാൻ വർക്ക് ചെയ്യുന്നില്ല
stay|The power has gone off|കറന്റ് പോയി
stay|I need a towel|ഒരു ടവ്വൽ വേണം
stay|Can you clean the room?|മുറി വൃത്തിയാക്കാമോ?
stay|What time is breakfast?|പ്രാതൽ എപ്പോഴാണ്?
stay|I'm going out|ഞാൻ പുറത്ത് പോകുന്നു
stay|I'll come back late|ഞാൻ വൈകി വരും
stay|Can you wake me at six?|ആറ് മണിക്ക് എന്നെ ഉണർത്താമോ?
time|Today|ഇന്ന്
time|Tomorrow|നാളെ
time|Yesterday|ഇന്നലെ
time|Now|ഇപ്പോൾ
time|Later|പിന്നെ
time|Morning|രാവിലെ
time|Afternoon|ഉച്ചയ്ക്ക്
time|Evening|വൈകുന്നേരം
time|Night|രാത്രി
time|What time is it?|സമയം എത്രയായി?
time|At what time?|എത്ര മണിക്ക്?
time|Come at five o'clock|അഞ്ച് മണിക്ക് വരൂ
time|I'm late, sorry|വൈകിപ്പോയി, ക്ഷമിക്കണം
time|Sunday|ഞായറാഴ്ച
time|Monday|തിങ്കളാഴ്ച
time|Tuesday|ചൊവ്വാഴ്ച
time|Wednesday|ബുധനാഴ്ച
time|Thursday|വ്യാഴാഴ്ച
time|Friday|വെള്ളിയാഴ്ച
time|Saturday|ശനിയാഴ്ച
numbers|One|ഒന്ന്
numbers|Two|രണ്ട്
numbers|Three|മൂന്ന്
numbers|Four|നാല്
numbers|Five|അഞ്ച്
numbers|Six|ആറ്
numbers|Seven|ഏഴ്
numbers|Eight|എട്ട്
numbers|Nine|ഒമ്പത്
numbers|Ten|പത്ത്
numbers|Twenty|ഇരുപത്
numbers|Fifty|അമ്പത്
numbers|Hundred|നൂറ്
numbers|Five hundred|അഞ്ഞൂറ്
numbers|Thousand|ആയിരം
numbers|Rupees|രൂപ
numbers|Half|പകുതി
numbers|Money|പൈസ
health|Help!|സഹായിക്കണേ!
health|Call a doctor|ഡോക്ടറെ വിളിക്കൂ
health|Call an ambulance|ആംബുലൻസ് വിളിക്കൂ
health|Call the police|പോലീസിനെ വിളിക്കൂ
health|I'm not feeling well|എനിക്ക് സുഖമില്ല
health|I have a fever|എനിക്ക് പനിയുണ്ട്
health|I have a headache|എനിക്ക് തലവേദനയുണ്ട്
health|I have a stomach ache|എനിക്ക് വയറുവേദനയുണ്ട്
health|I have diarrhoea|എനിക്ക് വയറിളക്കമുണ്ട്
health|I feel dizzy|എനിക്ക് തലകറങ്ങുന്നു
health|I'm allergic to …|എനിക്ക് … അലർജിയാണ്
health|I need medicine|എനിക്ക് മരുന്ന് വേണം
health|Where is the nearest hospital?|ഏറ്റവും അടുത്തുള്ള ആശുപത്രി എവിടെയാണ്?
health|It hurts here|ഇവിടെ വേദനയുണ്ട്
health|I've lost my phone|എന്റെ ഫോൺ കാണാനില്ല
health|I've lost my bag|എന്റെ ബാഗ് കാണാനില്ല
health|Please call this number|ഈ നമ്പറിൽ വിളിക്കാമോ?
health|Be careful!|സൂക്ഷിക്കണം!
health|Stop!|നിൽക്കൂ!
health|Hospital|ആശുപത്രി
phone|Can I charge my phone?|ഫോൺ ചാർജ് ചെയ്യാമോ?
phone|Is there signal here?|ഇവിടെ റേഞ്ച് ഉണ്ടോ?
phone|Where can I buy a SIM card?|സിം കാർഡ് എവിടെ കിട്ടും?
phone|I'll call you|ഞാൻ വിളിക്കാം
phone|What's your number?|നിങ്ങളുടെ നമ്പർ എന്താണ്?
phone|Send me a WhatsApp message|വാട്ട്സ്ആപ്പിൽ മെസേജ് അയക്കൂ|WhatsAppil message ayakkoo
phone|Can you take a photo of us?|ഞങ്ങളുടെ ഒരു ഫോട്ടോ എടുത്തു തരാമോ?
chat|It's very hot|നല്ല ചൂടാണ്
chat|It's raining|മഴ പെയ്യുന്നു
chat|I'm tired|എനിക്ക് ക്ഷീണമുണ്ട്
chat|I'm sleepy|എനിക്ക് ഉറക്കം വരുന്നു
chat|I'm happy|എനിക്ക് സന്തോഷമായി
chat|Very beautiful|നല്ല ഭംഗി
chat|I like it|എനിക്ക് ഇഷ്ടമായി
chat|I love Kerala|എനിക്ക് കേരളം ഒരുപാട് ഇഷ്ടമാണ്
chat|Let's go|പോകാം
chat|Come here|ഇവിടെ വരൂ
chat|Come quickly|വേഗം വരൂ
chat|Slowly|പതുക്കെ
chat|Don't worry|വിഷമിക്കേണ്ട
chat|What happened?|എന്തു പറ്റി?
chat|Nothing|ഒന്നുമില്ല
chat|I'm coming|ഞാൻ വരുന്നു
chat|I'll be there soon|ഞാൻ ഉടനെ എത്താം
chat|Good morning|സുപ്രഭാതം
chat|Good night|ശുഭരാത്രി
`,
hi: `
basics|Hello|नमस्ते
basics|Thank you|धन्यवाद
basics|Thank you very much|बहुत बहुत धन्यवाद
basics|Yes|हाँ
basics|No|नहीं
basics|Okay|ठीक है
basics|Sorry / excuse me|माफ़ कीजिए
basics|No problem|कोई बात नहीं
basics|I don't understand|मुझे समझ नहीं आया
basics|I understand|मैं समझ गया
basics|Please speak slowly|धीरे बोलिए
basics|Can you say that again?|फिर से बोलिए
basics|I don't know Hindi|मुझे हिंदी नहीं आती
basics|I know a little Hindi|मुझे थोड़ी हिंदी आती है
basics|Do you speak English?|क्या आप अंग्रेज़ी बोलते हैं?
basics|What does this mean?|इसका मतलब क्या है?
basics|Wait a minute|एक मिनट
basics|Enough|बस
basics|I want this|मुझे यह चाहिए
basics|I don't want it|नहीं चाहिए
basics|Good|अच्छा
basics|Very good|बहुत अच्छा
basics|Really?|सच में?
basics|What?|क्या?
basics|Where?|कहाँ?
basics|When?|कब?
basics|Who?|कौन?
basics|Why?|क्यों?
basics|How?|कैसे?
basics|How much?|कितना?
basics|A little|थोड़ा
people|How are you?|आप कैसे हैं?
people|I'm fine|मैं ठीक हूँ
people|What is your name?|आपका नाम क्या है?
people|My name is …|मेरा नाम … है
people|Nice to meet you|आपसे मिलकर खुशी हुई
people|Where are you from?|आप कहाँ से हैं?
people|I'm from Australia|मैं ऑस्ट्रेलिया से हूँ|main Australia se hoon
people|This is my wife|यह मेरी पत्नी है
people|This is my husband|यह मेरे पति हैं
people|This is my daughter|यह मेरी बेटी है
people|This is my son|यह मेरा बेटा है
people|Have you eaten?|आपने खाना खाया?
people|Please sit|बैठिए
people|See you later|फिर मिलेंगे
people|Take care|अपना ख़याल रखना
people|Happy birthday|जन्मदिन मुबारक
people|Merry Christmas|क्रिसमस की शुभकामनाएँ
people|Happy New Year|नया साल मुबारक
people|Mother|माँ
people|Father|पिताजी
people|Elder brother|भैया
people|Elder sister|दीदी
people|Friend|दोस्त
food|I'm hungry|मुझे भूख लगी है
food|I'm thirsty|मुझे प्यास लगी है
food|Water|पानी
food|Tea|चाय
food|Coffee|कॉफ़ी
food|Give me one tea|एक चाय दीजिए
food|Rice (cooked)|चावल
food|Bread (roti)|रोटी
food|Chicken|चिकन
food|Egg|अंडा
food|Vegetables|सब्ज़ी
food|Milk|दूध
food|Sugar|चीनी
food|Salt|नमक
food|Not spicy|तीखा नहीं
food|Only a little spicy|थोड़ा कम तीखा
food|I'm vegetarian|मैं शाकाहारी हूँ
food|Very tasty|बहुत स्वादिष्ट
food|A little more, please|थोड़ा और दीजिए
food|That's enough, thank you|बस, धन्यवाद
food|The bill, please|बिल दीजिए
food|Pack it to take away|पैक कर दीजिए
shop|How much is this?|यह कितने का है?
shop|Too expensive|बहुत महंगा है
shop|Can you reduce it a bit?|थोड़ा कम कीजिए
shop|What's the final price?|आख़िरी दाम क्या है?
shop|I'll take this|मैं यह लूँगा
shop|Just looking|बस देख रहा हूँ
shop|Do you have a bigger size?|बड़ा साइज़ है?
shop|Do you take cards?|कार्ड चलेगा?
shop|Can I pay by UPI?|UPI चलेगा?
shop|Give me the change|बाकी पैसे दीजिए
travel|Will you go to …?|… चलोगे?
travel|How much to go there?|वहाँ जाने का कितना लगेगा?
travel|Put the meter on, please|मीटर चालू कीजिए
travel|Stop here|यहाँ रोकिए
travel|Go slowly|धीरे चलाइए
travel|Turn left|बाएँ मुड़िए
travel|Turn right|दाएँ मुड़िए
travel|Go straight|सीधे चलिए
travel|Wait here|यहाँ रुकिए
travel|Where is the bus stand?|बस स्टैंड कहाँ है?
travel|Where is the railway station?|रेलवे स्टेशन कहाँ है?
travel|Is it far?|क्या दूर है?
travel|How long will it take?|कितना समय लगेगा?
places|Where is the toilet?|टॉयलेट कहाँ है?
places|Where is the hospital?|अस्पताल कहाँ है?
places|Where is an ATM?|ATM कहाँ है?
places|I'm lost|मैं रास्ता भूल गया
places|Here|यहाँ
places|There|वहाँ
places|Near|पास
places|Far|दूर
places|House|घर
stay|Do you have a room?|कमरा खाली है?
stay|How much for one night?|एक रात का कितना है?
stay|Is there Wi-Fi?|वाई-फ़ाई है?|wifi hai?
stay|There's no hot water|गरम पानी नहीं आ रहा
stay|The power has gone off|बिजली चली गई
stay|I need a towel|एक तौलिया चाहिए
time|Today|आज
time|Tomorrow / yesterday|कल
time|Now|अभी
time|Later|बाद में
time|Morning|सुबह
time|Evening|शाम
time|Night|रात
time|What time is it?|कितने बजे हैं?
time|Sunday|रविवार
time|Monday|सोमवार
time|Tuesday|मंगलवार
time|Wednesday|बुधवार
time|Thursday|गुरुवार
time|Friday|शुक्रवार
time|Saturday|शनिवार
numbers|One|एक
numbers|Two|दो
numbers|Three|तीन
numbers|Four|चार
numbers|Five|पाँच
numbers|Six|छह
numbers|Seven|सात
numbers|Eight|आठ
numbers|Nine|नौ
numbers|Ten|दस
numbers|Twenty|बीस
numbers|Fifty|पचास
numbers|Hundred|सौ
numbers|Thousand|हज़ार
numbers|Rupees|रुपये
numbers|Money|पैसे
health|Help!|बचाओ!
health|Call a doctor|डॉक्टर को बुलाइए
health|Call an ambulance|एम्बुलेंस बुलाइए
health|Call the police|पुलिस को बुलाइए
health|I'm not feeling well|मेरी तबीयत ठीक नहीं है
health|I have a fever|मुझे बुखार है
health|I have a headache|मेरे सिर में दर्द है
health|I have a stomach ache|मेरे पेट में दर्द है
health|I need medicine|मुझे दवाई चाहिए
health|It hurts here|यहाँ दर्द है
health|I've lost my phone|मेरा फ़ोन खो गया
health|Hospital|अस्पताल
phone|Can I charge my phone?|क्या मैं फ़ोन चार्ज कर सकता हूँ?
phone|What's your number?|आपका नंबर क्या है?
phone|Can you take a photo of us?|हमारी एक फ़ोटो खींच देंगे?
chat|It's very hot|बहुत गर्मी है
chat|I'm tired|मैं थक गया हूँ
chat|Very beautiful|बहुत सुंदर
chat|I like it|मुझे पसंद आया
chat|Let's go|चलो
chat|Come here|यहाँ आइए
chat|Come quickly|जल्दी आइए
chat|Don't worry|चिंता मत कीजिए
chat|What happened?|क्या हुआ?
chat|I'm coming|मैं आ रहा हूँ
`,
ta: `
basics|Hello|வணக்கம்
basics|Thank you|நன்றி
basics|Thank you very much|ரொம்ப நன்றி
basics|Yes|ஆமாம்
basics|No / there isn't|இல்லை
basics|Okay|சரி
basics|Sorry|மன்னிக்கவும்
basics|No problem|பரவாயில்லை
basics|I don't understand|எனக்கு புரியல
basics|I understand|எனக்கு புரியுது
basics|Please speak slowly|மெதுவா பேசுங்க
basics|Can you say that again?|இன்னொரு தடவை சொல்லுங்க
basics|I don't know Tamil|எனக்கு தமிழ் தெரியாது
basics|I know a little Tamil|எனக்கு கொஞ்சம் தமிழ் தெரியும்
basics|Do you know English?|உங்களுக்கு இங்கிலீஷ் தெரியுமா?|ungalukku English theriyumaa?
basics|Wait a minute|ஒரு நிமிஷம்
basics|Enough|போதும்
basics|I want this|எனக்கு இது வேணும்
basics|I don't want it|வேண்டாம்
basics|Good|நல்லது
basics|Very good|ரொம்ப நல்லது
basics|What?|என்ன?
basics|Where?|எங்கே?
basics|When?|எப்போ?
basics|Who?|யாரு?
basics|Why?|ஏன்?
basics|How?|எப்படி?
basics|How much?|எவ்வளவு?
basics|A little|கொஞ்சம்
people|How are you?|எப்படி இருக்கீங்க?
people|I'm fine|நான் நல்லா இருக்கேன்
people|What is your name?|உங்க பேர் என்ன?
people|My name is …|என் பேர் …
people|Nice to meet you|உங்களை சந்திச்சதுல சந்தோஷம்
people|Where are you from?|நீங்க எங்கிருந்து வர்றீங்க?
people|I'm from Australia|நான் ஆஸ்திரேலியாவுல இருந்து வரேன்|naan Australiaavula irundhu varen
people|This is my wife|இவங்க என் மனைவி
people|This is my husband|இவர் என் கணவர்
people|This is my daughter|இவ என் பொண்ணு
people|This is my son|இவன் என் பையன்
people|Have you eaten?|சாப்பிட்டீங்களா?
people|Please sit|உட்காருங்க
people|See you later|அப்புறம் பார்க்கலாம்
people|Bye (I'll go and come back)|போயிட்டு வரேன்
people|Happy birthday|பிறந்தநாள் வாழ்த்துக்கள்
people|Merry Christmas|கிறிஸ்துமஸ் வாழ்த்துக்கள்|Christmas vaazhtthukkal
people|Happy New Year|புத்தாண்டு வாழ்த்துக்கள்
people|Mother|அம்மா
people|Father|அப்பா
people|Elder brother|அண்ணா
people|Elder sister|அக்கா
people|Friend|நண்பர்
food|I'm hungry|எனக்கு பசிக்குது
food|I'm thirsty|எனக்கு தாகமா இருக்கு
food|Water|தண்ணீர்
food|Tea|டீ|tea
food|Coffee|காபி
food|Give me one coffee|ஒரு காபி கொடுங்க
food|Rice (cooked)|சாதம்
food|Fish|மீன்
food|Chicken|சிக்கன்|chicken
food|Egg|முட்டை
food|Vegetables|காய்கறி
food|Milk|பால்
food|Sugar|சர்க்கரை
food|Salt|உப்பு
food|Not spicy|காரம் வேண்டாம்
food|Only a little spicy|காரம் கொஞ்சமா போதும்
food|I'm vegetarian|நான் சைவம்
food|Very tasty|ரொம்ப ருசியா இருக்கு
food|A little more, please|இன்னும் கொஞ்சம் கொடுங்க
food|That's enough, thank you|போதும், நன்றி
food|The bill, please|பில் கொடுங்க|bill kodunga
food|Pack it to take away|பார்சல் பண்ணுங்க
shop|How much is this?|இது எவ்வளவு?
shop|Too expensive|ரொம்ப விலை
shop|Can you reduce it a bit?|கொஞ்சம் குறைச்சு கொடுங்க
shop|What's the final price?|கடைசி விலை என்ன?
shop|I'll take this|இதை எடுத்துக்கறேன்
shop|Just looking|சும்மா பார்க்கறேன்
shop|Do you have a bigger size?|பெரிய சைஸ் இருக்கா?|periya size irukkaa?
shop|Do you take cards?|கார்டு எடுப்பீங்களா?|card eduppeengalaa?
shop|Can I pay by GPay / UPI?|ஜிபே பண்ணலாமா?|GPay pannalaamaa?
shop|Give me the change|மீதி சில்லறை கொடுங்க
travel|Will you go to …?|… போவீங்களா?
travel|How much to go there?|அங்கே போக எவ்வளவு ஆகும்?
travel|Put the meter on, please|மீட்டர் போடுங்க|meter podunga
travel|Stop here|இங்கே நிறுத்துங்க
travel|Go slowly|மெதுவா போங்க
travel|Turn left|இடது பக்கம் திரும்புங்க
travel|Turn right|வலது பக்கம் திரும்புங்க
travel|Go straight|நேரா போங்க
travel|Wait here|இங்கே காத்திருங்க
travel|Where is the bus stand?|பஸ் ஸ்டாண்ட் எங்கே?|bus stand enge?
travel|Where is the railway station?|ரயில் நிலையம் எங்கே?
travel|Is it far?|தூரமா?
travel|How long will it take?|எவ்வளவு நேரம் ஆகும்?
places|Where is the toilet?|டாய்லெட் எங்கே?|toilet enge?
places|Where is the hospital?|மருத்துவமனை எங்கே?
places|Where is the temple?|கோவில் எங்கே?
places|Where is the church?|சர்ச் எங்கே?|church enge?
places|I'm lost|எனக்கு வழி தெரியல
places|Here|இங்கே
places|There|அங்கே
places|Near|பக்கத்துல
places|Far|தூரம்
places|House|வீடு
stay|Do you have a room?|ரூம் இருக்கா?
stay|How much for one night?|ஒரு ராத்திரிக்கு எவ்வளவு?
stay|Is there Wi-Fi?|வைஃபை இருக்கா?|wifi irukkaa?
stay|There's no hot water|சுடு தண்ணீர் வரல
stay|The power has gone off|கரண்ட் போயிடுச்சு|current poyiducchu
stay|I need a towel|ஒரு டவல் வேணும்|oru towel venum
time|Today|இன்னைக்கு
time|Tomorrow|நாளைக்கு
time|Yesterday|நேத்து
time|Now|இப்போ
time|Later|அப்புறம்
time|Morning|காலையில
time|Evening|சாயங்காலம்
time|Night|ராத்திரி
time|What time is it?|மணி என்ன?
time|Sunday|ஞாயிறு
time|Monday|திங்கள்
time|Tuesday|செவ்வாய்
time|Wednesday|புதன்|budhan
time|Thursday|வியாழன்
time|Friday|வெள்ளி
time|Saturday|சனி
numbers|One|ஒன்று
numbers|Two|இரண்டு
numbers|Three|மூன்று
numbers|Four|நான்கு
numbers|Five|ஐந்து
numbers|Six|ஆறு
numbers|Seven|ஏழு
numbers|Eight|எட்டு
numbers|Nine|ஒன்பது
numbers|Ten|பத்து
numbers|Twenty|இருபது
numbers|Fifty|ஐம்பது
numbers|Hundred|நூறு
numbers|Thousand|ஆயிரம்
numbers|Rupees|ரூபாய்
numbers|Money|பணம்
health|Help!|உதவி!
health|Call a doctor|டாக்டரை கூப்பிடுங்க|doctorai kooppidunga
health|Call an ambulance|ஆம்புலன்ஸ் கூப்பிடுங்க
health|Call the police|போலீஸை கூப்பிடுங்க
health|I'm not feeling well|எனக்கு உடம்பு சரியில்லை
health|I have a fever|எனக்கு காய்ச்சல்
health|I have a headache|எனக்கு தலைவலி
health|I have a stomach ache|எனக்கு வயிறு வலி
health|I need medicine|எனக்கு மருந்து வேணும்
health|It hurts here|இங்கே வலிக்குது
health|I've lost my phone|என் போன் காணோம்|en phone kaanom
health|Hospital|மருத்துவமனை
phone|Can I charge my phone?|போன் சார்ஜ் பண்ணலாமா?|phone charge pannalaamaa?
phone|What's your number?|உங்க நம்பர் என்ன?
phone|Can you take a photo of us?|எங்களை ஒரு போட்டோ எடுக்க முடியுமா?|engalai oru photo edukka mudiyumaa?
chat|It's very hot|ரொம்ப வெயிலா இருக்கு
chat|I'm tired|எனக்கு களைப்பா இருக்கு
chat|Very beautiful|ரொம்ப அழகா இருக்கு
chat|I like it|எனக்கு பிடிச்சிருக்கு
chat|Let's go|போகலாம்
chat|Come here|இங்கே வாங்க
chat|Come quickly|சீக்கிரம் வாங்க
chat|Don't worry|கவலைப்படாதீங்க
chat|What happened?|என்ன ஆச்சு?
chat|I'm coming|நான் வரேன்
`,
te: `
basics|Hello|నమస్కారం
basics|Thank you|ధన్యవాదాలు
basics|Yes|అవును
basics|No|కాదు
basics|There isn't / no|లేదు
basics|Okay|సరే
basics|Sorry|క్షమించండి
basics|No problem|పర్వాలేదు
basics|I don't understand|నాకు అర్థం కాలేదు
basics|I understand|నాకు అర్థమైంది
basics|Please speak slowly|నెమ్మదిగా మాట్లాడండి
basics|Can you say that again?|మళ్ళీ చెప్పండి
basics|I don't know Telugu|నాకు తెలుగు రాదు
basics|I know a little Telugu|నాకు కొంచెం తెలుగు వచ్చు
basics|Do you know English?|మీకు ఇంగ్లీష్ వచ్చా?|meeku English vacchaa?
basics|Wait a minute|ఒక్క నిమిషం
basics|Enough|చాలు
basics|I want this|నాకు ఇది కావాలి
basics|I don't want it|వద్దు
basics|Good|బాగుంది
basics|What?|ఏమిటి?
basics|Where?|ఎక్కడ?
basics|When?|ఎప్పుడు?
basics|Who?|ఎవరు?
basics|Why?|ఎందుకు?
basics|How?|ఎలా?
basics|How much?|ఎంత?
basics|A little|కొంచెం
people|How are you?|ఎలా ఉన్నారు?
people|I'm fine|నేను బాగున్నాను
people|What is your name?|మీ పేరు ఏమిటి?
people|My name is …|నా పేరు …
people|Nice to meet you|మిమ్మల్ని కలవడం సంతోషం
people|Where are you from?|మీరు ఎక్కడి నుంచి?
people|I'm from Australia|నేను ఆస్ట్రేలియా నుంచి వచ్చాను|nenu Australia nunchi vacchaanu
people|This is my wife|ఈమె నా భార్య
people|This is my husband|ఈయన నా భర్త
people|This is my daughter|ఈమె నా కూతురు
people|This is my son|వీడు నా కొడుకు
people|Have you eaten?|భోజనం చేశారా?
people|Please sit|కూర్చోండి
people|See you later|మళ్ళీ కలుద్దాం
people|Happy birthday|పుట్టినరోజు శుభాకాంక్షలు
people|Merry Christmas|క్రిస్మస్ శుభాకాంక్షలు
people|Happy New Year|నూతన సంవత్సర శుభాకాంక్షలు
people|Mother|అమ్మ
people|Father|నాన్న
people|Elder brother|అన్నయ్య
people|Elder sister|అక్క
people|Friend|స్నేహితుడు
food|I'm hungry|నాకు ఆకలిగా ఉంది
food|I'm thirsty|నాకు దాహంగా ఉంది
food|Water|నీళ్ళు
food|Tea|టీ
food|Coffee|కాఫీ
food|Rice (cooked)|అన్నం
food|Chicken|చికెన్
food|Egg|గుడ్డు
food|Vegetables|కూరగాయలు
food|Milk|పాలు
food|Sugar|చక్కెర
food|Salt|ఉప్పు
food|Not spicy|కారం వద్దు
food|Only a little spicy|కారం కొంచెం చాలు
food|I'm vegetarian|నేను శాకాహారిని
food|Very tasty|చాలా రుచిగా ఉంది
food|A little more, please|ఇంకొంచెం వేయండి
food|That's enough, thank you|చాలు, ధన్యవాదాలు
food|The bill, please|బిల్ ఇవ్వండి
food|Pack it to take away|పార్సెల్ చేయండి
shop|How much is this?|ఇది ఎంత?
shop|Too expensive|చాలా ఖరీదు
shop|Can you reduce it a bit?|కొంచెం తగ్గించండి
shop|What's the final price?|చివరి ధర ఎంత?
shop|I'll take this|ఇది తీసుకుంటాను
shop|Just looking|ఊరికే చూస్తున్నాను
shop|Do you take cards?|కార్డ్ తీసుకుంటారా?
shop|Can I pay by UPI?|UPI చేయొచ్చా?
travel|Will you go to …?|… వస్తారా?
travel|How much to go there?|అక్కడికి వెళ్ళడానికి ఎంత?
travel|Stop here|ఇక్కడ ఆపండి
travel|Go slowly|నెమ్మదిగా వెళ్ళండి
travel|Turn left|ఎడమ వైపు తిరగండి
travel|Turn right|కుడి వైపు తిరగండి
travel|Go straight|నేరుగా వెళ్ళండి
travel|Wait here|ఇక్కడ ఉండండి
travel|Where is the bus stand?|బస్ స్టాండ్ ఎక్కడ?
travel|Where is the railway station?|రైల్వే స్టేషన్ ఎక్కడ?
travel|Is it far?|దూరమా?
travel|How long will it take?|ఎంత సేపు పడుతుంది?
places|Where is the toilet?|టాయిలెట్ ఎక్కడ?|toilet ekkada?
places|Where is the hospital?|ఆసుపత్రి ఎక్కడ?
places|Where is the temple?|గుడి ఎక్కడ?
places|I'm lost|నేను దారి తప్పిపోయాను
places|Here|ఇక్కడ
places|There|అక్కడ
places|Near|దగ్గర
places|Far|దూరం
places|House|ఇల్లు
stay|Do you have a room?|గది ఖాళీ ఉందా?
stay|How much for one night?|ఒక రాత్రికి ఎంత?
stay|Is there Wi-Fi?|వైఫై ఉందా?|wifi undaa?
stay|There's no hot water|వేడి నీళ్ళు రావట్లేదు
stay|The power has gone off|కరెంట్ పోయింది
time|Today|ఈరోజు
time|Tomorrow|రేపు
time|Yesterday|నిన్న
time|Now|ఇప్పుడు
time|Later|తర్వాత
time|Morning|ఉదయం
time|Evening|సాయంత్రం
time|Night|రాత్రి
time|What time is it?|టైమ్ ఎంత?
time|Sunday|ఆదివారం
time|Monday|సోమవారం
time|Tuesday|మంగళవారం
time|Wednesday|బుధవారం
time|Thursday|గురువారం
time|Friday|శుక్రవారం
time|Saturday|శనివారం
numbers|One|ఒకటి
numbers|Two|రెండు
numbers|Three|మూడు
numbers|Four|నాలుగు
numbers|Five|ఐదు
numbers|Six|ఆరు
numbers|Seven|ఏడు
numbers|Eight|ఎనిమిది
numbers|Nine|తొమ్మిది
numbers|Ten|పది
numbers|Twenty|ఇరవై
numbers|Fifty|యాభై
numbers|Hundred|వంద
numbers|Thousand|వెయ్యి
numbers|Rupees|రూపాయలు
numbers|Money|డబ్బు
health|Help!|సహాయం చేయండి!
health|Call a doctor|డాక్టర్‌ని పిలవండి|doctorni pilavandi
health|Call an ambulance|అంబులెన్స్ పిలవండి
health|Call the police|పోలీసులను పిలవండి
health|I'm not feeling well|నాకు ఒంట్లో బాగాలేదు
health|I have a fever|నాకు జ్వరంగా ఉంది
health|I have a headache|నాకు తలనొప్పిగా ఉంది
health|I have a stomach ache|నాకు కడుపునొప్పిగా ఉంది
health|I need medicine|నాకు మందు కావాలి
health|It hurts here|ఇక్కడ నొప్పిగా ఉంది
health|I've lost my phone|నా ఫోన్ పోయింది
health|Hospital|ఆసుపత్రి
phone|Can I charge my phone?|ఫోన్ ఛార్జ్ చేయొచ్చా?|phone charge cheyocchaa?
phone|What's your number?|మీ నంబర్ ఏమిటి?
chat|It's very hot|చాలా ఎండగా ఉంది
chat|I'm tired|నాకు అలసటగా ఉంది
chat|Very beautiful|చాలా అందంగా ఉంది
chat|I like it|నాకు నచ్చింది
chat|Let's go|వెళ్దాం
chat|Come here|ఇక్కడికి రండి
chat|Come quickly|త్వరగా రండి
chat|Don't worry|బాధపడకండి
chat|What happened?|ఏమైంది?
chat|I'm coming|నేను వస్తున్నాను
`
};
