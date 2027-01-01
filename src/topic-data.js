// Original conversation prompts: each topic supplies three distinct openers and a practical note.
export const categories = [
  {
    "slug": "india",
    "name": "India",
    "intro": "Explore everyday Indian culture without asking for a stranger’s exact location. Share interests, traditions and stories; RandomTalk does not match by country.",
    "topics": [
      {
        "slug": "cricket",
        "name": "Cricket",
        "prompts": [
          "Would you rather bat or bowl?",
          "Which cricket skill is hardest to learn?",
          "What makes a close match exciting?"
        ],
        "tip": "Compare the game rather than arguing over teams."
      },
      {
        "slug": "street-food",
        "name": "Street food",
        "prompts": [
          "Which snack would you recommend to a visitor?",
          "Do you prefer sweet, spicy or tangy flavours?",
          "What would go on your ideal snack plate?"
        ],
        "tip": "Ask about food preferences before suggesting a dish."
      },
      {
        "slug": "festivals",
        "name": "Festivals",
        "prompts": [
          "Which celebration has your favourite atmosphere?",
          "Do you enjoy lights, music or shared meals most?",
          "What is a tradition you would like to learn about?"
        ],
        "tip": "Do not assume everyone celebrates the same festivals."
      },
      {
        "slug": "railway-journeys",
        "name": "Rail journeys",
        "prompts": [
          "Window seat or aisle seat?",
          "What makes a long train ride enjoyable?",
          "What would you pack for a day journey?"
        ],
        "tip": "Keep exact travel schedules and ticket details private."
      },
      {
        "slug": "chai",
        "name": "Tea breaks",
        "prompts": [
          "Masala chai or plain tea?",
          "What snack goes best with tea?",
          "Would you build a quiet café or a lively tea stall?"
        ],
        "tip": "Use tastes as an easy low-pressure starting point."
      },
      {
        "slug": "indian-cinema",
        "name": "Indian cinema",
        "prompts": [
          "Do you enjoy comedy, action or quiet dramas?",
          "Which film genre deserves more attention?",
          "What makes a movie worth rewatching?"
        ],
        "tip": "Ask for spoiler permission first."
      },
      {
        "slug": "monsoon",
        "name": "Monsoon days",
        "prompts": [
          "What is your favourite rainy-day sound?",
          "Would you stay indoors or walk under an umbrella?",
          "Which meal feels perfect in rainy weather?"
        ],
        "tip": "Keep real-time location out of weather stories."
      },
      {
        "slug": "school-memories",
        "name": "School memories",
        "prompts": [
          "Which subject surprised you most?",
          "What was a memorable school event?",
          "What advice would you give a younger student?"
        ],
        "tip": "Avoid school names or identifying classmates."
      },
      {
        "slug": "regional-cooking",
        "name": "Regional cooking",
        "prompts": [
          "What cooking technique would you like to try?",
          "Rice, bread or noodles for dinner?",
          "Which spice changes a simple dish the most?"
        ],
        "tip": "Respect unfamiliar regional cuisines."
      },
      {
        "slug": "badminton",
        "name": "Badminton",
        "prompts": [
          "Singles or doubles?",
          "What is more satisfying, a long rally or a smash?",
          "Which movement skill would you practise?"
        ],
        "tip": "Focus on fun and technique, not physical appearance."
      },
      {
        "slug": "kabaddi",
        "name": "Kabaddi",
        "prompts": [
          "Would you prefer raiding or defending?",
          "What makes a team coordinate well?",
          "Which sport has a similar strategy?"
        ],
        "tip": "Explain rules for people who are new to the sport."
      },
      {
        "slug": "indian-music",
        "name": "Indian music",
        "prompts": [
          "Do you prefer film songs, indie music or folk?",
          "What instruments catch your attention?",
          "What makes a live performance memorable?"
        ],
        "tip": "Describe music rather than sharing untrusted links."
      },
      {
        "slug": "local-markets",
        "name": "Local markets",
        "prompts": [
          "What would you look for at a weekend market?",
          "Do you enjoy bargaining or fixed prices?",
          "Which craft item would you display at home?"
        ],
        "tip": "Describe markets generally rather than sharing a meeting spot."
      },
      {
        "slug": "diwali-ideas",
        "name": "Festival lights",
        "prompts": [
          "Paper lanterns or fairy lights?",
          "What homemade decoration would you try?",
          "Which festive snack would you make?"
        ],
        "tip": "Keep celebrations inclusive and safe."
      },
      {
        "slug": "holi-colours",
        "name": "Colour celebrations",
        "prompts": [
          "Which colour combination makes you happy?",
          "What music suits a colourful celebration?",
          "How would you celebrate without making a mess?"
        ],
        "tip": "Respect boundaries; never pressure anyone to join."
      },
      {
        "slug": "village-life",
        "name": "Countryside experiences",
        "prompts": [
          "What do you enjoy about open spaces?",
          "What skill might you learn from rural life?",
          "Would you prefer a garden or a balcony?"
        ],
        "tip": "Do not ask for land ownership or a village address."
      },
      {
        "slug": "city-life",
        "name": "City routines",
        "prompts": [
          "What makes public transport convenient?",
          "What makes a city feel welcoming?",
          "What is your favourite way to unwind after commuting?"
        ],
        "tip": "Avoid precise routes, workplaces and home addresses."
      },
      {
        "slug": "indian-art",
        "name": "Traditional art",
        "prompts": [
          "Which pattern would you like to learn to draw?",
          "Do you like geometric or nature-inspired designs?",
          "What craft could you make with paper?"
        ],
        "tip": "Invite curiosity instead of treating cultures as stereotypes."
      },
      {
        "slug": "exam-preparation",
        "name": "Exam preparation life",
        "prompts": [
          "What helps you revise a difficult chapter?",
          "Do you study alone or with a group?",
          "What small reward follows a productive session?"
        ],
        "tip": "Discuss habits, not exam roll numbers or personal scores."
      },
      {
        "slug": "weekend-in-india",
        "name": "Indian weekends",
        "prompts": [
          "Would you spend a free day outdoors or at home?",
          "What simple activity brings family or friends together?",
          "Which hobby would you try next Sunday?"
        ],
        "tip": "Ask before inviting a stranger to talk off-platform."
      }
    ]
  },
  {
    "slug": "languages",
    "name": "Languages",
    "intro": "Practise conversation, compare expressions and learn respectfully. These pages offer prompts, not language-based matching.",
    "topics": [
      {
        "slug": "hindi",
        "name": "Hindi conversation",
        "prompts": [
          "नमस्ते! आपका दिन कैसा रहा?",
          "आपको खाली समय में क्या करना पसंद है?",
          "आप कौन-सी नई स्किल सीखना चाहेंगे?"
        ],
        "tip": "अगर सामने वाले को हिंदी न आती हो, तो सरल भाषा में बात करें।"
      },
      {
        "slug": "hinglish",
        "name": "Hinglish chat",
        "prompts": [
          "Aaj ka din kaisa gaya?",
          "Weekend par kya plan karna pasand hai?",
          "Aapko kaunsi cheez seekhne mein maza aata hai?"
        ],
        "tip": "Ask whether Hinglish is comfortable before switching."
      },
      {
        "slug": "english",
        "name": "English speaking practice",
        "prompts": [
          "What is one thing you enjoyed today?",
          "How would you describe your favourite hobby?",
          "Which new word did you learn recently?"
        ],
        "tip": "Speak slowly and allow mistakes without correcting every sentence."
      },
      {
        "slug": "bengali",
        "name": "Bengali language chat",
        "prompts": [
          "What expression in Bengali sounds especially warm to you?",
          "Which Bengali story or poem would you recommend?",
          "What is a polite greeting a beginner can learn?"
        ],
        "tip": "Ask a willing speaker to explain pronunciation rather than guessing."
      },
      {
        "slug": "punjabi",
        "name": "Punjabi conversation",
        "prompts": [
          "Which Punjabi greeting would you teach a beginner?",
          "What type of Punjabi music do you enjoy?",
          "What everyday phrase is useful when meeting someone?"
        ],
        "tip": "Don't assume a person's language from their name."
      },
      {
        "slug": "marathi",
        "name": "Marathi conversation",
        "prompts": [
          "Which Marathi phrase is handy in a café?",
          "What story would you recommend to a Marathi learner?",
          "Which word has a meaning you find interesting?"
        ],
        "tip": "Let the speaker choose how much they want to translate."
      },
      {
        "slug": "gujarati",
        "name": "Gujarati conversation",
        "prompts": [
          "What is a friendly Gujarati greeting?",
          "Which everyday expression sounds cheerful to you?",
          "What is a simple sentence you would teach a visitor?"
        ],
        "tip": "Make practising language optional and lighthearted."
      },
      {
        "slug": "tamil",
        "name": "Tamil conversation",
        "prompts": [
          "Which Tamil expression would help greet a new friend?",
          "What Tamil film would you recommend to a learner?",
          "What is an everyday word with a memorable sound?"
        ],
        "tip": "Invite corrections politely and do not mimic accents."
      },
      {
        "slug": "telugu",
        "name": "Telugu conversation",
        "prompts": [
          "What is a kind greeting in Telugu?",
          "Which everyday Telugu phrase is easy to remember?",
          "What type of story would you enjoy discussing?"
        ],
        "tip": "Choose simple exchanges rather than testing someone's fluency."
      },
      {
        "slug": "kannada",
        "name": "Kannada conversation",
        "prompts": [
          "Which Kannada greeting would you teach first?",
          "What word would be useful at a bookstore?",
          "What Kannada expression do you enjoy hearing?"
        ],
        "tip": "Thank people for corrections without demanding free lessons."
      },
      {
        "slug": "malayalam",
        "name": "Malayalam conversation",
        "prompts": [
          "What Malayalam word do beginners find interesting?",
          "Which everyday phrase is useful for a visitor?",
          "What kind of story would make a fun language lesson?"
        ],
        "tip": "Be patient with spelling and regional differences."
      },
      {
        "slug": "urdu",
        "name": "Urdu conversation",
        "prompts": [
          "What polite Urdu expression would you use to greet someone?",
          "Which style of poetry interests you?",
          "What word sounds beautiful to your ears?"
        ],
        "tip": "Discuss cultural expressions respectfully without political assumptions."
      },
      {
        "slug": "spanish",
        "name": "Spanish conversation",
        "prompts": [
          "¿Qué te gusta hacer en tu tiempo libre?",
          "¿Prefieres el cine o la música?",
          "¿Qué comida te gustaría probar?"
        ],
        "tip": "Ask if Spanish is welcome; switch languages if needed."
      },
      {
        "slug": "french",
        "name": "French conversation",
        "prompts": [
          "Quel est ton passe-temps préféré ?",
          "Tu préfères la ville ou la campagne ?",
          "Quel livre recommanderais-tu ?"
        ],
        "tip": "Let both people set a comfortable level of formality."
      },
      {
        "slug": "german",
        "name": "German conversation",
        "prompts": [
          "Was machst du gern in deiner Freizeit?",
          "Magst du lieber Tee oder Kaffee?",
          "Welches Spiel spielst du gern?"
        ],
        "tip": "Keep grammar feedback friendly and requested."
      },
      {
        "slug": "japanese",
        "name": "Japanese language practice",
        "prompts": [
          "Which Japanese greeting do you use most often?",
          "What topic helps you remember vocabulary?",
          "What Japanese phrase would you like to understand better?"
        ],
        "tip": "Avoid stereotypes and ask before discussing media fandoms."
      },
      {
        "slug": "korean",
        "name": "Korean language practice",
        "prompts": [
          "Which phrase would be useful in a casual introduction?",
          "What type of Korean story helps you practise listening?",
          "Which word do you keep mixing up?"
        ],
        "tip": "Acknowledge that politeness levels vary with context."
      },
      {
        "slug": "arabic",
        "name": "Arabic language practice",
        "prompts": [
          "Which Arabic greeting would you teach a beginner?",
          "What is your favourite way to remember new words?",
          "Which everyday topic would be useful for practice?"
        ],
        "tip": "Allow for dialect differences and don't presume religion."
      },
      {
        "slug": "pronunciation",
        "name": "Pronunciation practice",
        "prompts": [
          "Which sound do you find challenging to pronounce?",
          "Do tongue twisters help you practise?",
          "Which word was tricky until you heard it slowly?"
        ],
        "tip": "Offer feedback only if the other person asks."
      },
      {
        "slug": "language-exchange",
        "name": "Language exchange",
        "prompts": [
          "What language would you happily practise for five minutes?",
          "Would you prefer vocabulary or casual conversation?",
          "Could we each share one useful expression?"
        ],
        "tip": "Agree on a balanced exchange; no one owes a lesson."
      }
    ]
  },
  {
    "slug": "hobbies",
    "name": "Hobbies",
    "intro": "Discover shared interests and swap small, practical ideas. Topic pages provide starter questions; choose an available interest in the chat lobby.",
    "topics": [
      {
        "slug": "reading",
        "name": "Reading",
        "prompts": [
          "Do you prefer short stories or novels?",
          "What makes a character memorable?",
          "Would you read outside your usual genre?"
        ],
        "tip": "Ask before sharing plot twists."
      },
      {
        "slug": "drawing",
        "name": "Drawing",
        "prompts": [
          "Do you sketch objects or imaginary scenes?",
          "Which pencil or colour would you choose for a quick sketch?",
          "What would you draw with three minutes free?"
        ],
        "tip": "Celebrate experimentation over skill levels."
      },
      {
        "slug": "photography",
        "name": "Photography",
        "prompts": [
          "What subject is fun to photograph?",
          "Do you prefer warm light or cool light?",
          "How would you compose a picture of a rainy street?"
        ],
        "tip": "Discuss images without sharing identifiable photos."
      },
      {
        "slug": "cooking",
        "name": "Cooking",
        "prompts": [
          "What dish taught you a useful technique?",
          "What can you cook with three ingredients?",
          "Do you improvise or follow recipes?"
        ],
        "tip": "Ask about allergies before offering food suggestions."
      },
      {
        "slug": "baking",
        "name": "Baking",
        "prompts": [
          "What smells better, fresh bread or biscuits?",
          "What is your dream cake flavour?",
          "Have you tried a recipe that surprised you?"
        ],
        "tip": "Swap general tips rather than expecting exact recipes."
      },
      {
        "slug": "gardening",
        "name": "Gardening",
        "prompts": [
          "Which plant would you start with?",
          "What makes a balcony feel green?",
          "Would you grow herbs or flowers?"
        ],
        "tip": "Keep garden photos and addresses optional."
      },
      {
        "slug": "chess",
        "name": "Chess",
        "prompts": [
          "Which piece would you protect most carefully?",
          "Do you enjoy tactics or long strategic games?",
          "What chess habit helped you improve?"
        ],
        "tip": "Offer explanations without belittling beginners."
      },
      {
        "slug": "puzzles",
        "name": "Puzzles",
        "prompts": [
          "Do you prefer logic puzzles or word puzzles?",
          "What makes a riddle satisfying?",
          "Would you rather solve clues alone or together?"
        ],
        "tip": "Give hints instead of revealing answers unasked."
      },
      {
        "slug": "origami",
        "name": "Origami",
        "prompts": [
          "Which object would you fold from one sheet?",
          "Do you prefer symmetry or playful shapes?",
          "What is the most useful paper craft you know?"
        ],
        "tip": "Describe each fold patiently."
      },
      {
        "slug": "crochet",
        "name": "Crochet",
        "prompts": [
          "What small project would you crochet first?",
          "Which colour palette feels cosy?",
          "Do patterns or freehand designs appeal more?"
        ],
        "tip": "Don't judge imperfect work."
      },
      {
        "slug": "woodworking",
        "name": "Woodworking",
        "prompts": [
          "What useful object would you like to build?",
          "Do you prefer furniture or small crafts?",
          "What material texture do you find satisfying?"
        ],
        "tip": "Discuss safe beginner techniques and avoid risky shortcuts."
      },
      {
        "slug": "cycling",
        "name": "Cycling",
        "prompts": [
          "Do you enjoy slow rides or longer routes?",
          "What makes a bike ride relaxing?",
          "Would you rather ride beside trees or open fields?"
        ],
        "tip": "Avoid revealing regular routes or your location."
      },
      {
        "slug": "hiking",
        "name": "Hiking",
        "prompts": [
          "Would you choose a forest or a hill trail?",
          "What is one item worth packing for a walk?",
          "What natural detail do you notice first?"
        ],
        "tip": "Discuss general trails rather than sharing live coordinates."
      },
      {
        "slug": "birdwatching",
        "name": "Birdwatching",
        "prompts": [
          "Which bird call would you like to recognise?",
          "Do you enjoy watching birds alone or in a group?",
          "What makes a garden welcoming to birds?"
        ],
        "tip": "Avoid disturbing wildlife and revealing rare nesting locations."
      },
      {
        "slug": "astronomy",
        "name": "Astronomy",
        "prompts": [
          "Which night-sky object would you observe first?",
          "Would you rather see an eclipse or a meteor shower?",
          "What space question makes you curious?"
        ],
        "tip": "You do not need perfect answers to enjoy the topic."
      },
      {
        "slug": "journaling",
        "name": "Journaling",
        "prompts": [
          "What would you write about in a three-line journal?",
          "Do you prefer lists, reflections or sketches?",
          "What small moment was worth noticing today?"
        ],
        "tip": "Share only entries you're comfortable making public."
      },
      {
        "slug": "collecting",
        "name": "Collecting",
        "prompts": [
          "What harmless object would you enjoy collecting?",
          "What makes a collection meaningful?",
          "Would you sort by colour, age or theme?"
        ],
        "tip": "Don't request valuations or valuable-item details."
      },
      {
        "slug": "knitting",
        "name": "Knitting",
        "prompts": [
          "What would you make with one ball of yarn?",
          "Which stitch looks interesting to try?",
          "Would you choose a scarf or a small bag?"
        ],
        "tip": "Ask before offering technique corrections."
      },
      {
        "slug": "calligraphy",
        "name": "Calligraphy",
        "prompts": [
          "Which letter shape is satisfying to draw?",
          "Do you prefer a brush or a pen?",
          "What word would you write as artwork?"
        ],
        "tip": "Praise style and effort rather than judging handwriting."
      },
      {
        "slug": "miniature-making",
        "name": "Miniature making",
        "prompts": [
          "Which tiny room would you build?",
          "What ordinary object could become a miniature prop?",
          "What detail makes a model feel realistic?"
        ],
        "tip": "Use common materials and share safe crafting ideas."
      }
    ]
  },
  {
    "slug": "entertainment",
    "name": "Entertainment",
    "intro": "Talk about films, music, games and creative stories with friendly questions and spoiler-aware boundaries.",
    "topics": [
      {
        "slug": "comedy",
        "name": "Comedy",
        "prompts": [
          "What kind of humour makes you laugh?",
          "Do you enjoy witty dialogue or physical comedy?",
          "What makes a harmless joke memorable?"
        ],
        "tip": "Avoid humour directed at someone’s identity."
      },
      {
        "slug": "science-fiction",
        "name": "Science fiction",
        "prompts": [
          "Would you explore space or a futuristic city?",
          "Which technology would change daily life?",
          "What makes a convincing imaginary world?"
        ],
        "tip": "Ask before spoiling a story."
      },
      {
        "slug": "mystery",
        "name": "Mystery stories",
        "prompts": [
          "Do you try to guess the culprit?",
          "What makes a clue fair?",
          "Would a locked room or a hidden letter make a better premise?"
        ],
        "tip": "Avoid sharing endings without permission."
      },
      {
        "slug": "animation",
        "name": "Animation",
        "prompts": [
          "What animation style do you enjoy?",
          "Which fictional world would you visit for a day?",
          "What makes a character design stand out?"
        ],
        "tip": "Celebrate different artistic styles."
      },
      {
        "slug": "documentaries",
        "name": "Documentaries",
        "prompts": [
          "Which subject would you watch a documentary about?",
          "What makes a documentary engaging?",
          "Do you prefer nature, history or technology stories?"
        ],
        "tip": "Distinguish documented facts from opinions."
      },
      {
        "slug": "music-discovery",
        "name": "Music discovery",
        "prompts": [
          "Do you find new songs through friends or playlists?",
          "Which genre would you explore next?",
          "What makes a song enjoyable on repeat?"
        ],
        "tip": "Make recommendations by title rather than suspicious download links."
      },
      {
        "slug": "live-music",
        "name": "Live music",
        "prompts": [
          "Would you pick a small venue or a big festival?",
          "Which instrument would you want to hear live?",
          "What makes a performance memorable?"
        ],
        "tip": "Don’t ask strangers to disclose exact event plans."
      },
      {
        "slug": "instruments",
        "name": "Musical instruments",
        "prompts": [
          "What instrument would you learn if you had a month?",
          "Do you prefer melody or rhythm?",
          "Which sound is calming to you?"
        ],
        "tip": "Encourage practice without judging ability."
      },
      {
        "slug": "board-games",
        "name": "Board games",
        "prompts": [
          "Would you choose teamwork or friendly competition?",
          "What makes a game easy to teach?",
          "Which board game mechanic is clever?"
        ],
        "tip": "Explain rules to new players without pressure."
      },
      {
        "slug": "video-games",
        "name": "Video games",
        "prompts": [
          "What kind of game feels relaxing?",
          "Would you explore an open world or solve missions?",
          "What makes a game tutorial good?"
        ],
        "tip": "Do not ask for account credentials or gamer IDs."
      },
      {
        "slug": "cozy-games",
        "name": "Cozy games",
        "prompts": [
          "What relaxing activity would you put in a game?",
          "Would you design a farm or a tiny town?",
          "What makes a game feel low-stress?"
        ],
        "tip": "Discuss mechanics without making purchases a requirement."
      },
      {
        "slug": "sports-fandom",
        "name": "Sports fandom",
        "prompts": [
          "What makes a live match exciting?",
          "Do you enjoy knowing statistics or watching casually?",
          "Which sport would you try for fun?"
        ],
        "tip": "Keep team rivalry respectful."
      },
      {
        "slug": "podcasts",
        "name": "Podcasts",
        "prompts": [
          "Do you prefer interviews or narrative episodes?",
          "Which topic deserves a short series?",
          "What makes a good podcast host?"
        ],
        "tip": "Suggest public titles, not personal links."
      },
      {
        "slug": "theatre",
        "name": "Theatre",
        "prompts": [
          "What role would you enjoy playing on stage?",
          "Do you prefer musicals or spoken plays?",
          "What makes a stage set creative?"
        ],
        "tip": "Respect different levels of stage experience."
      },
      {
        "slug": "dance",
        "name": "Dance",
        "prompts": [
          "Which dance style interests you?",
          "Would you learn choreography or improvise?",
          "What makes dancing fun without a performance goal?"
        ],
        "tip": "Avoid requests for video or body-focused comments."
      },
      {
        "slug": "film-music",
        "name": "Film soundtracks",
        "prompts": [
          "What makes background music support a scene?",
          "Do you notice instruments or rhythm first?",
          "Which movie mood is fun to score imaginatively?"
        ],
        "tip": "Describe music in words rather than reproducing melodies."
      },
      {
        "slug": "fan-theories",
        "name": "Fan theories",
        "prompts": [
          "What makes a theory plausible?",
          "Would you change the ending of a fictional story?",
          "How do you distinguish clues from coincidence?"
        ],
        "tip": "Keep theories separate from confirmed plot facts."
      },
      {
        "slug": "story-writing",
        "name": "Story writing",
        "prompts": [
          "What would happen if a character lost their map?",
          "Do you prefer big adventures or ordinary moments?",
          "What makes a satisfying ending?"
        ],
        "tip": "Co-create fiction without asking for personal secrets."
      },
      {
        "slug": "trivia",
        "name": "Trivia",
        "prompts": [
          "Which subject would you choose for a quiz?",
          "Do you enjoy easy warm-ups or hard questions?",
          "What surprising harmless fact would you share?"
        ],
        "tip": "Verify uncertain facts instead of treating guesses as true."
      },
      {
        "slug": "movie-night",
        "name": "Movie night",
        "prompts": [
          "What three genres would make a great movie marathon?",
          "Would you choose a classic or a new release?",
          "What snack belongs at your movie night?"
        ],
        "tip": "Ask for spoiler preferences before discussing scenes."
      }
    ]
  },
  {
    "slug": "study",
    "name": "Study & learning",
    "intro": "For adult learners: exchange study ideas without sharing school IDs, exam credentials or private grades.",
    "topics": [
      {
        "slug": "study-routines",
        "name": "Study routines",
        "prompts": [
          "What task starts a productive study session?",
          "Do you plan study time by topics or minutes?",
          "What helps you restart after a distraction?"
        ],
        "tip": "Suggest small habits rather than criticising another person's routine."
      },
      {
        "slug": "note-taking",
        "name": "Note-taking",
        "prompts": [
          "Do diagrams or bullet points help you remember?",
          "How would you summarise a chapter in five lines?",
          "What note format works for revisions?"
        ],
        "tip": "Keep notes clear and test them with active recall."
      },
      {
        "slug": "mathematics",
        "name": "Mathematics",
        "prompts": [
          "What maths concept became easier with a picture?",
          "Would you solve a puzzle mentally or on paper?",
          "Which everyday calculation is useful?"
        ],
        "tip": "Explain reasoning rather than competing over speed."
      },
      {
        "slug": "computer-science",
        "name": "Computer science",
        "prompts": [
          "What concept would you explain with an analogy?",
          "Which tiny program would you build for fun?",
          "What makes an algorithm easy to understand?"
        ],
        "tip": "Don't request passwords, tokens or private source code."
      },
      {
        "slug": "history",
        "name": "History",
        "prompts": [
          "What makes a museum exhibit memorable?",
          "Which historical invention would be interesting to discuss?",
          "How can you compare different accounts of an event?"
        ],
        "tip": "Distinguish evidence from speculation."
      },
      {
        "slug": "geography",
        "name": "Geography",
        "prompts": [
          "What type of landscape interests you?",
          "What would you learn from a good map?",
          "Which climate would you enjoy exploring?"
        ],
        "tip": "Avoid guessing someone’s location."
      },
      {
        "slug": "science",
        "name": "Science",
        "prompts": [
          "What everyday observation raises a science question?",
          "Which experiment would be fun to demonstrate safely?",
          "What makes a scientific explanation convincing?"
        ],
        "tip": "Prefer evidence and safe demonstrations."
      },
      {
        "slug": "memory-techniques",
        "name": "Memory techniques",
        "prompts": [
          "Do spaced reviews or pictures help you recall?",
          "How would you learn a list of unrelated ideas?",
          "What makes a mnemonic easy to remember?"
        ],
        "tip": "Try a small recall test instead of promising instant memory."
      },
      {
        "slug": "public-speaking",
        "name": "Public speaking",
        "prompts": [
          "What helps you start a short speech?",
          "How would you explain an idea in one minute?",
          "Do you prefer notes or improvising?"
        ],
        "tip": "Give feedback only with consent."
      },
      {
        "slug": "group-study",
        "name": "Group study",
        "prompts": [
          "What ground rule would make a study group productive?",
          "How would you split a chapter among friends?",
          "What should happen when someone is stuck?"
        ],
        "tip": "Avoid sharing private student records."
      },
      {
        "slug": "language-learning",
        "name": "Language learning habits",
        "prompts": [
          "Which daily habit helps you retain vocabulary?",
          "Do you prefer reading or listening practice?",
          "How would you revise new words tomorrow?"
        ],
        "tip": "Use realistic goals and respect different learning speeds."
      },
      {
        "slug": "exam-day",
        "name": "Exam day routines",
        "prompts": [
          "What helps you stay organized before an exam?",
          "Which revision task feels useful the day before?",
          "How would you handle a difficult question calmly?"
        ],
        "tip": "Discuss preparation without asking for exam centres or admit cards."
      },
      {
        "slug": "coding-practice",
        "name": "Coding practice",
        "prompts": [
          "Which small coding problem would you try today?",
          "Do you prefer debugging or writing from scratch?",
          "What makes a solution readable?"
        ],
        "tip": "Never share secret keys or private code without permission."
      },
      {
        "slug": "online-courses",
        "name": "Online courses",
        "prompts": [
          "What makes an online lesson effective?",
          "How do you choose a course topic?",
          "Would a small project help you practise?"
        ],
        "tip": "Treat certificates and employment claims cautiously."
      },
      {
        "slug": "library-habits",
        "name": "Library habits",
        "prompts": [
          "What makes a study space comfortable?",
          "How would you choose a book quickly?",
          "What helps you focus in a quiet room?"
        ],
        "tip": "Keep your library location and schedule private."
      },
      {
        "slug": "critical-thinking",
        "name": "Critical thinking",
        "prompts": [
          "What questions help you check a claim?",
          "How would you handle conflicting explanations?",
          "What makes a reliable source?"
        ],
        "tip": "Be willing to say when you are unsure."
      },
      {
        "slug": "time-management",
        "name": "Time management",
        "prompts": [
          "What is one task you could finish in ten minutes?",
          "How would you break a large project into stages?",
          "Do reminders or written plans suit you better?"
        ],
        "tip": "Avoid treating one schedule as suitable for everyone."
      },
      {
        "slug": "creative-learning",
        "name": "Creative learning",
        "prompts": [
          "How would you make a difficult fact into a picture?",
          "What subject would you teach with a game?",
          "Which analogy made an idea click?"
        ],
        "tip": "Encourage exploration without promising exam results."
      },
      {
        "slug": "skill-building",
        "name": "Skill building",
        "prompts": [
          "Which small skill would you practise for a week?",
          "How would you measure progress fairly?",
          "What mistake taught you something useful?"
        ],
        "tip": "Keep goals concrete and manageable."
      },
      {
        "slug": "revision-questions",
        "name": "Revision questions",
        "prompts": [
          "What makes a self-test helpful?",
          "Do you revise definitions or examples first?",
          "How would you explain a hard topic to a beginner?"
        ],
        "tip": "Use retrieval practice and verify uncertain answers."
      }
    ]
  },
  {
    "slug": "careers",
    "name": "Careers & work",
    "intro": "Compare general workplace skills and career ideas without sharing employers' confidential information, application credentials or private income.",
    "topics": [
      {
        "slug": "first-job",
        "name": "First job experiences",
        "prompts": [
          "What skill would you practise before a first job?",
          "Which question is useful when joining a team?",
          "What makes a workplace welcoming to beginners?"
        ],
        "tip": "Keep employer and contact details private."
      },
      {
        "slug": "interview-practice",
        "name": "Interview practice",
        "prompts": [
          "How would you explain a project in one minute?",
          "What makes an interview answer clear?",
          "What question would you ask a future teammate?"
        ],
        "tip": "Practise general answers without sharing sensitive application data."
      },
      {
        "slug": "resume-ideas",
        "name": "Résumé ideas",
        "prompts": [
          "How would you describe a small project honestly?",
          "What makes a résumé easy to read?",
          "Which skill would you demonstrate with an example?"
        ],
        "tip": "Do not upload private résumés or phone numbers to a stranger."
      },
      {
        "slug": "software-careers",
        "name": "Software careers",
        "prompts": [
          "What would you build as a small portfolio project?",
          "Do you enjoy interfaces or backend logic?",
          "What makes a code review useful?"
        ],
        "tip": "Discuss public examples, not proprietary code."
      },
      {
        "slug": "design-careers",
        "name": "Design careers",
        "prompts": [
          "What makes a helpful interface easy to navigate?",
          "How would you test a design with users?",
          "Which visual detail makes a layout readable?"
        ],
        "tip": "Critique design choices respectfully."
      },
      {
        "slug": "freelancing",
        "name": "Freelancing habits",
        "prompts": [
          "What makes a project brief clear?",
          "How would you estimate the effort for a small task?",
          "What helps set professional boundaries?"
        ],
        "tip": "Avoid sending payment requests or private client documents."
      },
      {
        "slug": "remote-work",
        "name": "Remote working",
        "prompts": [
          "What helps a distributed team communicate?",
          "How would you organize a focused afternoon at home?",
          "What makes a written update useful?"
        ],
        "tip": "Keep employer systems and home addresses private."
      },
      {
        "slug": "teamwork",
        "name": "Teamwork",
        "prompts": [
          "What makes someone a good collaborator?",
          "How would you divide a shared task?",
          "What helps resolve different opinions?"
        ],
        "tip": "Discuss actions rather than blaming identifiable people."
      },
      {
        "slug": "learning-at-work",
        "name": "Learning at work",
        "prompts": [
          "Which skill would you learn from a colleague?",
          "How can a beginner ask useful questions?",
          "What makes feedback practical?"
        ],
        "tip": "Respect confidentiality and others' time."
      },
      {
        "slug": "office-communication",
        "name": "Workplace communication",
        "prompts": [
          "What makes an email easy to understand?",
          "When would you choose a call instead of a message?",
          "How would you ask for clarification politely?"
        ],
        "tip": "Use hypothetical examples, not private messages."
      },
      {
        "slug": "career-change",
        "name": "Career change ideas",
        "prompts": [
          "Which skill could transfer between fields?",
          "How would you explore a job before switching?",
          "What kind of small project could demonstrate interest?"
        ],
        "tip": "Avoid pressuring anyone into a decision."
      },
      {
        "slug": "entrepreneurship",
        "name": "Entrepreneurship ideas",
        "prompts": [
          "What small everyday problem needs a better solution?",
          "How would you test whether people want your idea?",
          "What makes a useful first prototype?"
        ],
        "tip": "Do not share confidential business plans or ask for investments."
      },
      {
        "slug": "customer-service",
        "name": "Customer service",
        "prompts": [
          "What makes a customer feel heard?",
          "How could you explain a delay clearly?",
          "How would you respond to a confusing request?"
        ],
        "tip": "Use invented scenarios without sharing customer data."
      },
      {
        "slug": "teaching",
        "name": "Teaching skills",
        "prompts": [
          "What makes an explanation memorable?",
          "How would you teach a concept without jargon?",
          "What question checks understanding?"
        ],
        "tip": "Avoid sharing real student names or grades."
      },
      {
        "slug": "project-planning",
        "name": "Project planning",
        "prompts": [
          "How would you break a task into milestones?",
          "What would you do when a deadline changes?",
          "Which detail belongs in a progress update?"
        ],
        "tip": "Share examples that do not expose work information."
      },
      {
        "slug": "internships",
        "name": "Internship preparation",
        "prompts": [
          "What would you want to learn during an internship?",
          "How would you describe a college project concisely?",
          "What question could help you understand the role?"
        ],
        "tip": "Do not post application IDs or certificates in anonymous chats."
      },
      {
        "slug": "productivity-at-work",
        "name": "Work productivity",
        "prompts": [
          "How do you remember small recurring tasks?",
          "What makes meetings worth the time?",
          "How would you protect a focus block?"
        ],
        "tip": "Test routines instead of promising a productivity miracle."
      },
      {
        "slug": "professional-feedback",
        "name": "Professional feedback",
        "prompts": [
          "How would you make feedback specific?",
          "What makes criticism easier to hear?",
          "What is a kind way to suggest an alternative?"
        ],
        "tip": "Ask permission before critiquing a stranger’s work."
      },
      {
        "slug": "portfolio-projects",
        "name": "Portfolio projects",
        "prompts": [
          "Which useful tool could you build in a weekend?",
          "What should a project demo show first?",
          "How would you describe a design decision?"
        ],
        "tip": "Use original work and acknowledge borrowed sources."
      },
      {
        "slug": "work-life-balance",
        "name": "Work and personal time",
        "prompts": [
          "What helps you mentally finish a workday?",
          "What activity makes a short break worthwhile?",
          "How would you protect time for a hobby?"
        ],
        "tip": "Respect that schedules and responsibilities differ."
      }
    ]
  },
  {
    "slug": "everyday",
    "name": "Everyday life",
    "intro": "Easy, low-pressure questions for ordinary conversations. Share general preferences, not identifying details.",
    "topics": [
      {
        "slug": "morning-routines",
        "name": "Morning routines",
        "prompts": [
          "What makes a morning feel calm?",
          "Would you rather start with a walk or a quiet cup of tea?",
          "What small task helps you begin the day?"
        ],
        "tip": "Avoid asking someone for their exact daily schedule."
      },
      {
        "slug": "weekend-plans",
        "name": "Weekend ideas",
        "prompts": [
          "Would you pick a bookshop or a park?",
          "What indoor hobby suits a free afternoon?",
          "What simple outing would you plan for a rainy weekend?"
        ],
        "tip": "Don't ask strangers where they will be."
      },
      {
        "slug": "favourite-meals",
        "name": "Favourite meals",
        "prompts": [
          "Which meal would you cook for a friendly gathering?",
          "What ingredients make a comforting meal?",
          "What food would you like to learn to prepare?"
        ],
        "tip": "Respect dietary preferences without personal scrutiny."
      },
      {
        "slug": "pets-and-animals",
        "name": "Pets and animals",
        "prompts": [
          "What animal behaviour makes you curious?",
          "Which fictional pet would you invent?",
          "What makes a good responsible pet owner?"
        ],
        "tip": "Never ask for a stranger's address or pet’s microchip details."
      },
      {
        "slug": "room-organization",
        "name": "Room organization",
        "prompts": [
          "What helps you keep a desk usable?",
          "Would you choose open shelves or closed storage?",
          "What object has a clever place in your room?"
        ],
        "tip": "Describe organization without requesting room photos."
      },
      {
        "slug": "rainy-days",
        "name": "Rainy days",
        "prompts": [
          "Would you read or cook on a rainy evening?",
          "Which sound do you find relaxing?",
          "What indoor activity would you try?"
        ],
        "tip": "Avoid real-time location questions."
      },
      {
        "slug": "small-acts-kindness",
        "name": "Small acts of kindness",
        "prompts": [
          "What small gesture improves someone's day?",
          "How would you thank a helpful stranger?",
          "What kind thing can be done without spending money?"
        ],
        "tip": "Keep real stories anonymous."
      },
      {
        "slug": "coffee-break",
        "name": "Coffee breaks",
        "prompts": [
          "Coffee, tea or another drink?",
          "Would you prefer a lively café or a quiet corner?",
          "What topic makes a short break enjoyable?"
        ],
        "tip": "Don’t ask for a particular café or meeting time."
      },
      {
        "slug": "simple-habits",
        "name": "Simple habits",
        "prompts": [
          "What tiny habit makes daily life easier?",
          "Which task feels good when done early?",
          "How would you remind yourself of a new routine?"
        ],
        "tip": "Discuss preferences rather than prescribing a strict schedule."
      },
      {
        "slug": "home-cooking",
        "name": "Everyday home cooking",
        "prompts": [
          "What quick dish do you enjoy making?",
          "What leftovers can become a new meal?",
          "Which cooking skill saves you time?"
        ],
        "tip": "Share general ideas and consider food allergies."
      },
      {
        "slug": "shopping-habits",
        "name": "Shopping habits",
        "prompts": [
          "Do you prefer a list or browsing?",
          "What makes a reusable item worthwhile?",
          "Which practical object would you recommend by description?"
        ],
        "tip": "Do not share payment information or ask for money."
      },
      {
        "slug": "seasonal-activities",
        "name": "Seasonal activities",
        "prompts": [
          "What activity suits a cool morning?",
          "What do you enjoy about changing seasons?",
          "Which indoor activity would you save for a hot day?"
        ],
        "tip": "Avoid treating everyone’s climate as the same."
      },
      {
        "slug": "weeknight-dinners",
        "name": "Weeknight dinner ideas",
        "prompts": [
          "Which ingredients make an easy dinner?",
          "What meal would you prepare with minimal washing up?",
          "Would you prefer a quick stir-fry or a slow soup?"
        ],
        "tip": "Offer meal ideas without commenting on weight."
      },
      {
        "slug": "everyday-technology",
        "name": "Everyday technology",
        "prompts": [
          "What gadget makes a routine task simpler?",
          "Which app feature do you wish existed?",
          "What technology could be easier to learn?"
        ],
        "tip": "Never ask for login codes or screenshots containing private data."
      },
      {
        "slug": "small-space-living",
        "name": "Small-space living",
        "prompts": [
          "What furniture could serve two purposes?",
          "How would you create a reading corner?",
          "What storage idea is unexpectedly clever?"
        ],
        "tip": "Keep exact property details private."
      },
      {
        "slug": "music-for-moods",
        "name": "Music and moods",
        "prompts": [
          "What kind of music helps you focus?",
          "Do you like an upbeat or quiet background?",
          "What mood would your imaginary playlist have?"
        ],
        "tip": "Don't assume another person's emotional state."
      },
      {
        "slug": "outdoor-time",
        "name": "Outdoor time",
        "prompts": [
          "Would you choose a garden or a picnic spot?",
          "What do you notice on a short walk?",
          "Which outdoor activity feels approachable?"
        ],
        "tip": "Don't share live location or invite a stranger to meet."
      },
      {
        "slug": "minimalism",
        "name": "Minimalism ideas",
        "prompts": [
          "What object do you use almost every day?",
          "Which item is easier to borrow than own?",
          "How would you simplify a workspace?"
        ],
        "tip": "Avoid judging other people’s possessions."
      },
      {
        "slug": "household-skills",
        "name": "Household skills",
        "prompts": [
          "What harmless household skill is worth learning?",
          "Which simple repair taught you patience?",
          "What makes a useful cleaning routine?"
        ],
        "tip": "Don't suggest risky electrical or chemical shortcuts."
      },
      {
        "slug": "gratitude-moments",
        "name": "Noticing good moments",
        "prompts": [
          "What small thing made today pleasant?",
          "Which ordinary sound or smell do you enjoy?",
          "What kind gesture would you remember?"
        ],
        "tip": "Let people skip personal or emotional topics."
      }
    ]
  },
  {
    "slug": "travel",
    "name": "Travel & culture",
    "intro": "Imagine destinations and discuss geography, customs and travel styles. No location or nationality matching is offered.",
    "topics": [
      {
        "slug": "mountain-travel",
        "name": "Mountain travel",
        "prompts": [
          "Would you prefer a scenic viewpoint or a short trail?",
          "What makes a mountain landscape beautiful?",
          "Which item would you take for changing weather?"
        ],
        "tip": "Don't disclose upcoming itineraries to strangers."
      },
      {
        "slug": "beaches",
        "name": "Beach destinations",
        "prompts": [
          "Would you pick a quiet shore or a lively promenade?",
          "What activity would suit a beach afternoon?",
          "Which colour palette reminds you of the sea?"
        ],
        "tip": "Avoid sharing exact travel dates or hotel names."
      },
      {
        "slug": "train-travel",
        "name": "Train travel",
        "prompts": [
          "Would you choose a sleeper train or scenic daytime route?",
          "What makes a comfortable journey?",
          "What would you read during a long ride?"
        ],
        "tip": "Keep ticket and booking information private."
      },
      {
        "slug": "road-trips",
        "name": "Road trips",
        "prompts": [
          "What would be your ideal road-trip theme?",
          "How would you choose a rest stop?",
          "What snack belongs in a travel bag?"
        ],
        "tip": "Don't reveal your actual driving route."
      },
      {
        "slug": "museums",
        "name": "Museum visits",
        "prompts": [
          "Would you visit an art museum or a science museum?",
          "What makes an exhibit interactive?",
          "Which object would you want explained by a guide?"
        ],
        "tip": "Respect museum rules and cultural objects."
      },
      {
        "slug": "architecture",
        "name": "Architecture",
        "prompts": [
          "What makes a building interesting to look at?",
          "Do you prefer historic streets or modern skylines?",
          "How would you design a welcoming public square?"
        ],
        "tip": "Discuss public styles, not private property details."
      },
      {
        "slug": "national-parks",
        "name": "National parks",
        "prompts": [
          "What natural landscape would you like to learn about?",
          "What would you observe without disturbing it?",
          "Which season sounds enjoyable for a nature visit?"
        ],
        "tip": "Protect wildlife and avoid precise sensitive locations."
      },
      {
        "slug": "city-breaks",
        "name": "City breaks",
        "prompts": [
          "Would you focus on museums or food?",
          "How would you explore a city at a relaxed pace?",
          "What makes a city walk enjoyable?"
        ],
        "tip": "Choose public general topics rather than sharing accommodation details."
      },
      {
        "slug": "travel-photography",
        "name": "Travel photography",
        "prompts": [
          "What scene would tell a story without showing people?",
          "Would you photograph buildings or landscapes?",
          "How would you capture a sunrise mood?"
        ],
        "tip": "Respect privacy and photography rules."
      },
      {
        "slug": "food-tourism",
        "name": "Food tourism",
        "prompts": [
          "Which cuisine would you learn to cook after travelling?",
          "What dish would you ask a local to describe?",
          "Would you prefer a market or a cooking workshop?"
        ],
        "tip": "Avoid stereotyping cuisines or assuming diets."
      },
      {
        "slug": "desert-landscapes",
        "name": "Desert landscapes",
        "prompts": [
          "What colours would you notice in a desert?",
          "Would you rather learn about geology or desert wildlife?",
          "What makes a desert sunset distinctive?"
        ],
        "tip": "Don't suggest unsafe travel or off-trail routes."
      },
      {
        "slug": "island-life",
        "name": "Island destinations",
        "prompts": [
          "What would you explore on an imaginary island?",
          "Would you prefer a coastal town or a forest path?",
          "What makes island ecosystems interesting?"
        ],
        "tip": "Respect residents and environmental restrictions."
      },
      {
        "slug": "winter-travel",
        "name": "Winter travel",
        "prompts": [
          "What would you enjoy about a snowy landscape?",
          "Which indoor activity suits a cold trip?",
          "What would make travel comfortable in winter?"
        ],
        "tip": "Discuss general planning, not exact itineraries."
      },
      {
        "slug": "heritage-sites",
        "name": "Heritage sites",
        "prompts": [
          "What makes a historical site worth preserving?",
          "Would you learn through a guided tour or exhibits?",
          "Which architectural detail catches your eye?"
        ],
        "tip": "Respect local rules, sacred sites and conservation."
      },
      {
        "slug": "travel-language",
        "name": "Travel phrases",
        "prompts": [
          "What phrase would be useful when asking for directions?",
          "How would you politely ask for food suggestions?",
          "Which greeting would you learn before visiting somewhere?"
        ],
        "tip": "Ask speakers about context and respectful wording."
      },
      {
        "slug": "responsible-travel",
        "name": "Responsible travel",
        "prompts": [
          "What travel choice could reduce waste?",
          "How would you respect a local community?",
          "What makes a visitor behave thoughtfully?"
        ],
        "tip": "Avoid moralizing about someone else's resources."
      },
      {
        "slug": "travel-journals",
        "name": "Travel journals",
        "prompts": [
          "What would you record besides photographs?",
          "Would you sketch a scene or write a short reflection?",
          "Which detail helps remember a place?"
        ],
        "tip": "Write about experiences without identifying others."
      },
      {
        "slug": "packing-light",
        "name": "Packing light",
        "prompts": [
          "What useful object has two travel purposes?",
          "How would you pack for changing weather?",
          "What would you leave behind to save space?"
        ],
        "tip": "Keep luggage and booking details general."
      },
      {
        "slug": "imaginary-destinations",
        "name": "Imaginary destinations",
        "prompts": [
          "If you could visit a fictional city, what would it look like?",
          "What strange transportation would the residents use?",
          "Which peaceful landmark would you create?"
        ],
        "tip": "Keep the conversation playful and collaborative."
      },
      {
        "slug": "map-curiosity",
        "name": "Map curiosity",
        "prompts": [
          "What map feature helps you understand a region?",
          "Would you compare rivers or mountains?",
          "What would you put on a map of an imaginary world?"
        ],
        "tip": "Don't use the chat to locate a real stranger."
      }
    ]
  },
  {
    "slug": "questions",
    "name": "Conversation games",
    "intro": "Use these mini games and prompts to start a real two-way conversation. Anyone can skip a question.",
    "topics": [
      {
        "slug": "would-you-rather",
        "name": "Would you rather?",
        "prompts": [
          "Would you rather live near mountains or the ocean?",
          "Would you prefer unlimited books or unlimited board games?",
          "Would you rather learn drawing or an instrument?"
        ],
        "tip": "Explain your choices without judging the other answer."
      },
      {
        "slug": "this-or-that",
        "name": "This or that",
        "prompts": [
          "Sunrise or sunset?",
          "Paper notebook or digital notes?",
          "Quiet music or lively music?"
        ],
        "tip": "Add a short reason to keep each answer interesting."
      },
      {
        "slug": "creative-what-if",
        "name": "Creative what-if questions",
        "prompts": [
          "What if everyone could grow a garden in one day?",
          "What if the library lent out skills instead of books?",
          "What if streets had friendly themed colours?"
        ],
        "tip": "Treat your answers as imagination, not predictions."
      },
      {
        "slug": "three-favourites",
        "name": "Three favourites",
        "prompts": [
          "Which three hobbies would you suggest to a beginner?",
          "Which three snacks make a cosy evening?",
          "Which three fiction genres would you explore?"
        ],
        "tip": "Allow people to name fewer than three if they want."
      },
      {
        "slug": "describe-a-scene",
        "name": "Describe a scene",
        "prompts": [
          "How would you describe a peaceful park without colours?",
          "What sounds would you put in an imaginary café?",
          "Describe a quiet train carriage in five words."
        ],
        "tip": "Swap descriptions and compare details."
      },
      {
        "slug": "story-chain",
        "name": "Story chain",
        "prompts": [
          "A traveller found a curious, harmless key. What happened next?",
          "A tiny robot discovered a garden. Who did it meet?",
          "A librarian received a letter with no words. What did it contain?"
        ],
        "tip": "Build together without forcing one person to control the plot."
      },
      {
        "slug": "invent-a-product",
        "name": "Invent a product",
        "prompts": [
          "What gadget would make remembering errands easier?",
          "What could make writing on paper more fun?",
          "What object would help someone learn a new hobby?"
        ],
        "tip": "Pitch playful inventions, not financial solicitations."
      },
      {
        "slug": "one-minute-quiz",
        "name": "One-minute quiz",
        "prompts": [
          "What has keys but cannot open doors?",
          "Which has more sides: a hexagon or an octagon?",
          "What is one question you would add to a friendly quiz?"
        ],
        "tip": "Answers: a piano, an octagon. Offer a hint when asked."
      },
      {
        "slug": "tiny-debates",
        "name": "Tiny debates",
        "prompts": [
          "Are paper books or e-books better for relaxing?",
          "Are weekends better planned or spontaneous?",
          "Is a simple game better than a complex game?"
        ],
        "tip": "Keep disagreements friendly and subjective."
      },
      {
        "slug": "guess-the-object",
        "name": "Guess the object",
        "prompts": [
          "I have pages and a cover, but I can hold a thousand ideas. What am I?",
          "I make a room brighter but need no paint. What could I be?",
          "I turn but never walk; I might show time. What could I be?"
        ],
        "tip": "Accept several plausible answers and share yours."
      },
      {
        "slug": "emoji-stories",
        "name": "Emoji stories",
        "prompts": [
          "How would you describe a picnic using three emojis?",
          "Which emojis could represent a mystery story?",
          "How would you express a good morning with symbols?"
        ],
        "tip": "Avoid assuming emoji meanings are universal."
      },
      {
        "slug": "dream-workshop",
        "name": "Dream workshop",
        "prompts": [
          "What would a workshop for tiny inventions contain?",
          "Would you make crafts or gadgets there?",
          "Which tool would be most useful for safe beginner projects?"
        ],
        "tip": "Keep it imaginative and avoid hazardous build ideas."
      },
      {
        "slug": "fictional-worlds",
        "name": "Fictional worlds",
        "prompts": [
          "What would a floating city's parks look like?",
          "How would people travel in a library-shaped town?",
          "What custom would make a fantasy village welcoming?"
        ],
        "tip": "Let both participants contribute their ideas."
      },
      {
        "slug": "friendly-rankings",
        "name": "Friendly rankings",
        "prompts": [
          "Rank three rainy-day activities by comfort.",
          "Which three mythical creatures would make good fictional companions?",
          "What are three useful desk items, in order?"
        ],
        "tip": "Rank preferences, never people or identities."
      },
      {
        "slug": "perfect-day",
        "name": "An imaginary perfect day",
        "prompts": [
          "What would be the first activity of an ideal free day?",
          "What meal would fit the afternoon?",
          "How would you end it in a relaxing way?"
        ],
        "tip": "Discuss imagined plans rather than asking for precise real plans."
      },
      {
        "slug": "design-a-game",
        "name": "Design a game",
        "prompts": [
          "What objective would make a mini game fun?",
          "How would the rules encourage teamwork?",
          "What would count as a creative victory?"
        ],
        "tip": "Make success accessible to players of different skill levels."
      },
      {
        "slug": "food-game",
        "name": "Food imagination game",
        "prompts": [
          "What three foods could make a fictional feast?",
          "What would you name an unusual sandwich?",
          "Which dessert would fit a fantasy bakery?"
        ],
        "tip": "Respect food restrictions and avoid teasing preferences."
      },
      {
        "slug": "mini-riddles",
        "name": "Mini riddles",
        "prompts": [
          "What gets wetter as it dries?",
          "What grows shorter as it burns?",
          "What has a neck but no head?"
        ],
        "tip": "Possible answers: towel, candle, bottle. Give hints kindly."
      },
      {
        "slug": "describe-without-naming",
        "name": "Describe without naming",
        "prompts": [
          "Describe a bicycle without saying wheel.",
          "Describe a spoon without mentioning food.",
          "Describe a book without saying read."
        ],
        "tip": "Let the other person guess; accept creative descriptions."
      },
      {
        "slug": "five-word-stories",
        "name": "Five-word stories",
        "prompts": [
          "Can you describe an adventure in five words?",
          "Can you write a funny scene in five words?",
          "Can you create a peaceful ending in five words?"
        ],
        "tip": "Keep the topics light and let anyone opt out."
      }
    ]
  },
  {
    "slug": "safety",
    "name": "Safer conversations",
    "intro": "Useful boundary-setting scenarios for adults chatting with strangers. RandomTalk offers reporting, blocking and leaving; no service can guarantee another person's behaviour.",
    "topics": [
      {
        "slug": "guest-nicknames",
        "name": "Guest nicknames",
        "prompts": [
          "What makes a fictional nickname memorable?",
          "Would you pick a colour or an animal as inspiration?",
          "How would you choose a name without using personal identifiers?"
        ],
        "tip": "Never use full names, phone numbers or usernames from other accounts."
      },
      {
        "slug": "sharing-information",
        "name": "Personal information",
        "prompts": [
          "Which kinds of detail can stay private in a casual chat?",
          "How would you politely decline an address request?",
          "What general hobby could you discuss instead?"
        ],
        "tip": "Don't disclose IDs, account details, addresses, or live locations."
      },
      {
        "slug": "untrusted-links",
        "name": "Untrusted links",
        "prompts": [
          "How would you reply when you don't want to open a link?",
          "Which details make a message feel suspicious?",
          "What alternative topic could you suggest?"
        ],
        "tip": "Don't open unexpected links or download files from strangers."
      },
      {
        "slug": "pressure-to-share",
        "name": "Pressure to share",
        "prompts": [
          "How would you say you're not comfortable answering?",
          "What would a respectful response sound like?",
          "When is it reasonable to end a chat?"
        ],
        "tip": "Use Leave, Next, Block or Report if pressure continues."
      },
      {
        "slug": "payment-requests",
        "name": "Requests for money",
        "prompts": [
          "How would you decline an unexpected money request?",
          "What makes urgent requests concerning?",
          "What would you discuss instead of sending money?"
        ],
        "tip": "Never send money, gift cards or verification codes to strangers."
      },
      {
        "slug": "verification-codes",
        "name": "Verification codes",
        "prompts": [
          "What might you say to someone asking for a code?",
          "Why should login codes stay private?",
          "How would you redirect to a harmless topic?"
        ],
        "tip": "A one-time code can grant access to your account; don't share it."
      },
      {
        "slug": "private-photos",
        "name": "Photo privacy",
        "prompts": [
          "What is a kind way to decline a photo request?",
          "Which topics don't require images?",
          "Why can a picture contain identifying clues?"
        ],
        "tip": "You never owe a stranger a picture or video."
      },
      {
        "slug": "meeting-requests",
        "name": "Meeting requests",
        "prompts": [
          "How would you say you prefer to keep a chat online?",
          "What makes respecting a boundary important?",
          "What could you discuss instead of meeting?"
        ],
        "tip": "Do not share home addresses or private meeting locations."
      },
      {
        "slug": "respectful-boundaries",
        "name": "Respectful boundaries",
        "prompts": [
          "How would you ask permission before changing topics?",
          "What is a friendly way to skip a question?",
          "How can you acknowledge a clear no?"
        ],
        "tip": "Respect a refusal without asking for an explanation."
      },
      {
        "slug": "ending-a-chat",
        "name": "Ending a conversation",
        "prompts": [
          "What is a polite closing message?",
          "How would you handle a conversation that feels uncomfortable?",
          "When could you choose Next instead of explaining?"
        ],
        "tip": "You can leave at any time, even without a farewell."
      },
      {
        "slug": "reporting",
        "name": "Reporting unsafe behaviour",
        "prompts": [
          "What kinds of behaviour make you feel uncomfortable?",
          "What does a respectful disagreement sound like?",
          "When would ending a conversation be the better option?"
        ],
        "tip": "Report unsafe behaviour using the app if available and leave immediately if needed."
      },
      {
        "slug": "blocking",
        "name": "Blocking and rematching",
        "prompts": [
          "How would you set a simple boundary?",
          "What could a calm closing message say?",
          "Which safe feature would you use to leave an unwanted chat?"
        ],
        "tip": "Block a person who disregards your boundaries; don't retaliate."
      },
      {
        "slug": "voice-chat-privacy",
        "name": "Voice chat privacy",
        "prompts": [
          "Would you prefer text before voice?",
          "How would you decline a microphone request?",
          "What makes a shared space unsuitable for a call?"
        ],
        "tip": "Voice can reveal identity clues; mute or leave when uncomfortable."
      },
      {
        "slug": "harassment",
        "name": "Handling harassment",
        "prompts": [
          "What makes a conversation respectful?",
          "How would you avoid escalating an insult?",
          "What would you tell a friend about leaving an unsafe chat?"
        ],
        "tip": "Do not engage with threats; report and exit."
      },
      {
        "slug": "romance-scam-awareness",
        "name": "Romance scam awareness",
        "prompts": [
          "What makes an online friendship develop naturally?",
          "How would you decline an urgent financial request?",
          "What signs show a person respects boundaries?"
        ],
        "tip": "Be cautious of pressure, secrecy or financial requests from new contacts."
      },
      {
        "slug": "oversharing",
        "name": "Avoiding oversharing",
        "prompts": [
          "How could you turn a personal question into a general topic?",
          "Which harmless story could you tell instead?",
          "What makes a conversation enjoyable without private details?"
        ],
        "tip": "Pause before sending a message you may later regret."
      },
      {
        "slug": "age-gate",
        "name": "Adult-only chat",
        "prompts": [
          "What makes age-appropriate boundaries important?",
          "How would you react if someone said they were under 18?",
          "What friendly topic suits an adult-only space?"
        ],
        "tip": "RandomTalk is 18+; end and report conversations with minors."
      },
      {
        "slug": "impersonation",
        "name": "Impersonation awareness",
        "prompts": [
          "How would you respond to someone claiming authority?",
          "Why is a nickname not proof of identity?",
          "What neutral question could change the conversation?"
        ],
        "tip": "Don't rely on unverified claims or provide account details."
      },
      {
        "slug": "off-platform",
        "name": "Off-platform requests",
        "prompts": [
          "How would you decline a request to move to another app?",
          "Why might someone prefer to remain anonymous?",
          "How would you suggest continuing the current chat?"
        ],
        "tip": "Don't disclose personal social handles under pressure."
      },
      {
        "slug": "healthy-chat-habits",
        "name": "Balanced chat habits",
        "prompts": [
          "What is a comfortable way to take a break?",
          "How would you end a conversation before a planned task?",
          "What offline hobby could you try after chatting?"
        ],
        "tip": "Take breaks and keep chats voluntary."
      }
    ]
  }
]
