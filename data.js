window.EXAMS = [
  {
    "id": "e1",
    "year": 1405,
    "season": "بهار",
    "kind": "میان‌ترم",
    "teacher": "آرش ماری اوریاد",
    "source": "AI - Midterm - Solution.pdf",
    "pdf": "assets/pdf/1.pdf",
    "combined": true,
    "questions": [
      {
        "id": "e1q1",
        "number": "1",
        "title": "درست / نادرست؛ جست‌وجو، CSP و بیز",
        "scope": "mixed",
        "topic": "جست‌وجو | CSP | بازی | بیز",
        "answer": "آ تا ح قابل حل‌اند؛ ط و ی خارج از محدوده‌اند.\nآ) غلط: ممکن است گره با f<C* پشت گره‌ای با f بزرگ‌تر پنهان باشد؛ admissibility به‌تنهایی کافی نیست. ب) غلط: افزودن c به هر یال، مسیرهای طولانی‌تر را بیشتر جریمه می‌کند. ج) درست: ترکیب محدب دو کران پایین باز هم ≤ h* است. د) غلط: Beam ممکن است شاخهٔ Hill Climbing را با فرزندان بهتر شاخه‌های دیگر حذف کند. هـ) فقط برای یک گام و با فرض جهش مشابه؛ بعد از آن crossover رفتار را عوض می‌کند. و) غلط: K-consistency لزوماً (K−1)-consistency نیست؛ strong K لازم است. ز) درست: یک متغیر روی دور را ثابت کرده و مسئلهٔ درختی را d بار حل می‌کنیم. ح) غلط: مقدار ریشه حفظ می‌شود، اما گره‌های داخلی ممکن است فقط کران داشته باشند. ط) غلط؛ وجود شبکه با همین استقلال‌ها را می‌توان با جهت‌دهی مناسب نشان داد. ی) درست؛ گره‌های غیرجدِ شواهد و پرس‌وجو را می‌توان با جمع‌زدن حذف کرد.",
        "partial": false,
        "questionImages": [
          {
            "src": "assets/crop/e1q1-q-1.jpg",
            "page": 1,
            "file": "AI - Midterm - Solution.pdf"
          }
        ],
        "answerImages": [
          {
            "src": "assets/crop/e1q1-a-1.jpg",
            "page": 1,
            "file": "AI - Midterm - Solution.pdf"
          },
          {
            "src": "assets/crop/e1q1-a-2.jpg",
            "page": 2,
            "file": "AI - Midterm - Solution.pdf"
          },
          {
            "src": "assets/crop/e1q1-a-3.jpg",
            "page": 3,
            "file": "AI - Midterm - Solution.pdf"
          },
          {
            "src": "assets/crop/e1q1-a-4.jpg",
            "page": 4,
            "file": "AI - Midterm - Solution.pdf"
          }
        ],
        "answerPdfs": [
          {
            "name": "AI - Midterm - Solution.pdf",
            "url": "assets/pdf/1.pdf"
          }
        ],
        "answerNote": "برش مستقیم از پاسخنامهٔ اصلی؛ شمارهٔ صفحه برای مراجعه به PDF حفظ شده است."
      },
      {
        "id": "e1q2",
        "number": "2",
        "title": "اجرای UCS و A* روی گراف",
        "scope": "in",
        "topic": "جست‌وجوی آگاهانه",
        "answer": "الف) UCS با اولویت g، مسیر S→B→C→D→G با هزینه ۸ را برمی‌گرداند. ب) A* درختی با f=g+h ترتیب خروج S, SA, SAC, SB, SBC, SBCD, SBCDG را دارد؛ هزینه ۸ و بهینه است. ج) از یال B→C شرط x≤۲ به دست می‌آید؛ قیود سازگاری و ترتیب درخواستی با هم ناسازگارند، پس بازه‌ای وجود ندارد. برای جدول کامل صف، تصویر پاسخنامه را ببین.",
        "partial": true,
        "questionImages": [
          {
            "src": "assets/crop/e1q2-q-1.jpg",
            "page": 5,
            "file": "AI - Midterm - Solution.pdf"
          }
        ],
        "answerImages": [
          {
            "src": "assets/crop/e1q2-a-1.jpg",
            "page": 5,
            "file": "AI - Midterm - Solution.pdf"
          },
          {
            "src": "assets/crop/e1q2-a-2.jpg",
            "page": 6,
            "file": "AI - Midterm - Solution.pdf"
          }
        ],
        "answerPdfs": [
          {
            "name": "AI - Midterm - Solution.pdf",
            "url": "assets/pdf/1.pdf"
          }
        ],
        "answerNote": "برش مستقیم از پاسخنامهٔ اصلی؛ شمارهٔ صفحه برای مراجعه به PDF حفظ شده است."
      },
      {
        "id": "e1q3",
        "number": "3",
        "title": "CSP استقرار مدل‌ها روی سرور",
        "scope": "in",
        "topic": "CSP",
        "answer": "متغیرهای M1…M5 نماینده شمارهٔ سرورند. دامنهٔ اولیه M1={1,2,3}، M5={2,3,4} و بقیه {1,2,3,4}. قیود: M1≠M2، M2=M3+1، M4>M1، M5>M2، M4≠M5. بعد از AC: به‌ترتیب {1,2,3}، {2,3}، {1,2}، {2,3,4}، {3,4}. در MRV بین M2,M3,M5 تساوی داریم؛ درجهٔ M2 بیشینه است. LCV مقدار ۲ را انتخاب می‌کند چون ۲ مقدار از همسایه‌ها حذف می‌شود، در مقابل ۳ حذف برای مقدار ۳.",
        "partial": false,
        "questionImages": [
          {
            "src": "assets/crop/e1q3-q-1.jpg",
            "page": 7,
            "file": "AI - Midterm - Solution.pdf"
          }
        ],
        "answerImages": [
          {
            "src": "assets/crop/e1q3-a-1.jpg",
            "page": 7,
            "file": "AI - Midterm - Solution.pdf"
          },
          {
            "src": "assets/crop/e1q3-a-2.jpg",
            "page": 8,
            "file": "AI - Midterm - Solution.pdf"
          },
          {
            "src": "assets/crop/e1q3-a-3.jpg",
            "page": 9,
            "file": "AI - Midterm - Solution.pdf"
          }
        ],
        "answerPdfs": [
          {
            "name": "AI - Midterm - Solution.pdf",
            "url": "assets/pdf/1.pdf"
          }
        ],
        "answerNote": "برش مستقیم از پاسخنامهٔ اصلی؛ شمارهٔ صفحه برای مراجعه به PDF حفظ شده است."
      },
      {
        "id": "e1q4",
        "number": "4",
        "title": "درخت minimax و هرس آلفا-بتا",
        "scope": "in",
        "topic": "بازی خصمانه",
        "answer": "از چپ، شاخهٔ اول min(15,35,25)=15 است (برگ ۳۵ هرس می‌شود). شاخهٔ وسط با دیدن ۱۲ و داشتن α=15 قطع می‌شود؛ برگ‌های ۱۴ و ۱۱ بررسی نمی‌شوند. شاخهٔ راست مقدار min(24,50)=24 دارد و پس از ۳۲، برگ‌های ۵۰ و ۱۷ هرس می‌شوند. مقدار ریشه ۲۴ است. برای بخش ب، با مرتب‌سازی بهترین فرزندان زودتر، حداکثر ۷ برگ هرس می‌شود؛ چیدمان دقیق در تصویر رسمی است.",
        "partial": true,
        "questionImages": [
          {
            "src": "assets/crop/e1q4-q-1.jpg",
            "page": 10,
            "file": "AI - Midterm - Solution.pdf"
          }
        ],
        "answerImages": [
          {
            "src": "assets/crop/e1q4-a-1.jpg",
            "page": 10,
            "file": "AI - Midterm - Solution.pdf"
          }
        ],
        "answerPdfs": [
          {
            "name": "AI - Midterm - Solution.pdf",
            "url": "assets/pdf/1.pdf"
          }
        ],
        "answerNote": "برش مستقیم از پاسخنامهٔ اصلی؛ شمارهٔ صفحه برای مراجعه به PDF حفظ شده است."
      },
      {
        "id": "e1q5",
        "number": "5",
        "title": "D-separation و حذف متغیرها",
        "scope": "out",
        "topic": "شبکه بیزی",
        "answer": "الف) برقرار است؛ همه مسیرهای F از D یا E عبور می‌کنند و با شرط روی والدها بسته می‌شوند. ب) برقرار نیست؛ مسیر C←A→B→D فعال است. ج) مسیرهای فعال B به F را با جهت‌دهی DAG و collider کنترل کن. د) برای حذف متغیرها ابتدا متغیری با کمترین اندازه فاکتور حاصل انتخاب می‌شود؛ ترتیب دقیق در پاسخنامه آمده است.",
        "partial": true,
        "questionImages": [
          {
            "src": "assets/crop/e1q5-q-1.jpg",
            "page": 11,
            "file": "AI - Midterm - Solution.pdf"
          }
        ],
        "answerImages": [
          {
            "src": "assets/crop/e1q5-a-1.jpg",
            "page": 11,
            "file": "AI - Midterm - Solution.pdf"
          },
          {
            "src": "assets/crop/e1q5-a-2.jpg",
            "page": 12,
            "file": "AI - Midterm - Solution.pdf"
          }
        ],
        "answerPdfs": [
          {
            "name": "AI - Midterm - Solution.pdf",
            "url": "assets/pdf/1.pdf"
          }
        ],
        "answerNote": "برش مستقیم از پاسخنامهٔ اصلی؛ شمارهٔ صفحه برای مراجعه به PDF حفظ شده است."
      },
      {
        "id": "e1q6",
        "number": "6",
        "title": "محاسبه احتمال در شبکه بیزی",
        "scope": "out",
        "topic": "شبکه بیزی",
        "answer": "الف) حاصل‌ضرب 0.2×0.5×0.8×0.9×0.4=0.0288. ب) P(n+|a+)=0.13/0.49=13/49. ج) P(t+|c−,b+)=0.2×9/29+0.1×20/29=19/145. د) P(b+|a+)=0.7×0.58/0.49=29/35.",
        "partial": false,
        "questionImages": [
          {
            "src": "assets/crop/e1q6-q-1.jpg",
            "page": 13,
            "file": "AI - Midterm - Solution.pdf"
          }
        ],
        "answerImages": [
          {
            "src": "assets/crop/e1q6-a-1.jpg",
            "page": 13,
            "file": "AI - Midterm - Solution.pdf"
          },
          {
            "src": "assets/crop/e1q6-a-2.jpg",
            "page": 14,
            "file": "AI - Midterm - Solution.pdf"
          }
        ],
        "answerPdfs": [
          {
            "name": "AI - Midterm - Solution.pdf",
            "url": "assets/pdf/1.pdf"
          }
        ],
        "answerNote": "برش مستقیم از پاسخنامهٔ اصلی؛ شمارهٔ صفحه برای مراجعه به PDF حفظ شده است."
      },
      {
        "id": "e1q7",
        "number": "7",
        "title": "فیلترکردن در HMM تغییریافته",
        "scope": "out",
        "topic": "HMM",
        "answer": "در ساختار جدید، Et دو والد Xt و Zt دارد. گام پیش‌بینی همچنان Σx P(Xt|x)P(x|e1:t−1) است. در گام تصحیح، likelihood مؤثر را با حاشیه‌گیری روی Zt بساز: Σz P(et|Xt,z)P(z) (با فرض استقلال داده‌شده)، سپس توزیع را نرمال کن.",
        "partial": false,
        "questionImages": [
          {
            "src": "assets/crop/e1q7-q-1.jpg",
            "page": 15,
            "file": "AI - Midterm - Solution.pdf"
          }
        ],
        "answerImages": [
          {
            "src": "assets/crop/e1q7-a-1.jpg",
            "page": 15,
            "file": "AI - Midterm - Solution.pdf"
          }
        ],
        "answerPdfs": [
          {
            "name": "AI - Midterm - Solution.pdf",
            "url": "assets/pdf/1.pdf"
          }
        ],
        "answerNote": "برش مستقیم از پاسخنامهٔ اصلی؛ شمارهٔ صفحه برای مراجعه به PDF حفظ شده است."
      }
    ]
  },
  {
    "id": "e0",
    "year": 1405,
    "season": "بهار",
    "kind": "پایان‌ترم",
    "teacher": "آرش ماری اوریاد",
    "source": "AI - Final - Solution.pdf",
    "pdf": "assets/pdf/0.pdf",
    "combined": true,
    "questions": [
      {
        "id": "e0q1",
        "number": "1",
        "title": "سؤالات کوتاه یادگیری ماشین، MDP و RL",
        "scope": "mixed",
        "topic": "MDP | RL | یادگیری ماشین",
        "answer": "بخش‌های ح، ط، ی، ک، ل قابل حل‌اند؛ آ تا ز خارج‌اند.\nح) بله هر سیاست بهینه ارزش V* یکسان دارد. ط) Q بدون دانستن مدل امکان انتخاب argmax را فراهم می‌کند، برخلاف V. ی) TD پس از هر گذار به‌روزرسانی می‌شود و منتظر پایان اپیزود نیست. ک) پاداش تنک انتقال اعتبار را دشوار و یادگیری را کند می‌کند. ل) bonus اکتشاف برای حالت/کنش کم‌دیده، تجربهٔ جدید را تشویق می‌کند.\nآ) 1+2N(K−1) پارامتر آزاد. ب) غلط؛ افزایش حاشیه لزوماً برای تغییر علامت کافی نیست. ج) احتمال کلاس و تابع زیان هموار. د) smoothing، pruning، regularization، dropout. هـ) بله، σ(z)=(tanh(z/2)+1)/2 و وزن و بایاس خروجی قابل تبدیل‌اند. و) غلط؛ padding می‌تواند ابعاد را حفظ یا زیاد کند. ز) غلط؛ ابعاد W_K به ابعاد embedding و key وابسته است.",
        "partial": false,
        "questionImages": [
          {
            "src": "assets/crop/e0q1-q-1.jpg",
            "page": 1,
            "file": "AI - Final - Solution.pdf"
          }
        ],
        "answerImages": [
          {
            "src": "assets/crop/e0q1-a-1.jpg",
            "page": 1,
            "file": "AI - Final - Solution.pdf"
          },
          {
            "src": "assets/crop/e0q1-a-2.jpg",
            "page": 2,
            "file": "AI - Final - Solution.pdf"
          },
          {
            "src": "assets/crop/e0q1-a-3.jpg",
            "page": 3,
            "file": "AI - Final - Solution.pdf"
          }
        ],
        "answerPdfs": [
          {
            "name": "AI - Final - Solution.pdf",
            "url": "assets/pdf/0.pdf"
          }
        ],
        "answerNote": "برش مستقیم از پاسخنامهٔ اصلی؛ شمارهٔ صفحه برای مراجعه به PDF حفظ شده است."
      },
      {
        "id": "e0q2",
        "number": "2",
        "title": "درخت تصمیم خرید بیمه",
        "scope": "out",
        "topic": "درخت تصمیم",
        "answer": "H(Y)=1. برای سن، entropy شرطی برابر 0.3×0.918≈0.2754 و IG≈0.7246 است. برای درآمد، هر دو گروه متوازن‌اند و IG=0. پس سن ریشه است. در شاخه Senior با درآمد پایین دو نمونه با برچسب متضاد داریم؛ یکی اشتباه می‌شود و دقت ۹۰٪ است.",
        "partial": false,
        "questionImages": [
          {
            "src": "assets/crop/e0q2-q-1.jpg",
            "page": 4,
            "file": "AI - Final - Solution.pdf"
          }
        ],
        "answerImages": [
          {
            "src": "assets/crop/e0q2-a-1.jpg",
            "page": 4,
            "file": "AI - Final - Solution.pdf"
          },
          {
            "src": "assets/crop/e0q2-a-2.jpg",
            "page": 5,
            "file": "AI - Final - Solution.pdf"
          }
        ],
        "answerPdfs": [
          {
            "name": "AI - Final - Solution.pdf",
            "url": "assets/pdf/0.pdf"
          }
        ],
        "answerNote": "برش مستقیم از پاسخنامهٔ اصلی؛ شمارهٔ صفحه برای مراجعه به PDF حفظ شده است."
      },
      {
        "id": "e0q3",
        "number": "3",
        "title": "شبکه عصبی برای دو ناحیه مثلثی",
        "scope": "out",
        "topic": "شبکه عصبی",
        "answer": "H(z)=1 اگر z≥0. لایه اول H(x1+x2−1)، H(1−x1)، H(1−x2)، H(x1+x2+1)، H(−x1)، H(−x2). لایه دوم دو AND با H(h1+h2+h3−3) و H(h4+h5+h6−3). خروجی OR با H(u+v−1). ضرایب داخل H همان وزن و جملهٔ ثابت بایاس است.",
        "partial": false,
        "questionImages": [
          {
            "src": "assets/crop/e0q3-q-1.jpg",
            "page": 6,
            "file": "AI - Final - Solution.pdf"
          }
        ],
        "answerImages": [
          {
            "src": "assets/crop/e0q3-a-1.jpg",
            "page": 6,
            "file": "AI - Final - Solution.pdf"
          }
        ],
        "answerPdfs": [
          {
            "name": "AI - Final - Solution.pdf",
            "url": "assets/pdf/0.pdf"
          }
        ],
        "answerNote": "برش مستقیم از پاسخنامهٔ اصلی؛ شمارهٔ صفحه برای مراجعه به PDF حفظ شده است."
      },
      {
        "id": "e0q4",
        "number": "4",
        "title": "گرادیان Softmax و Cross-Entropy",
        "scope": "out",
        "topic": "شبکه عصبی",
        "answer": "با si=exp(zi)، S=Σsj و ŷi=si/S، داریم ∂ŷj/∂zi=ŷj(δij−ŷi). بنابراین ∂L/∂zi=−Σj yj(δij−ŷi)=ŷi−yi چون برچسب one-hot است. گراف محاسباتی در تصویر پاسخنامه است.",
        "partial": false,
        "questionImages": [
          {
            "src": "assets/crop/e0q4-q-1.jpg",
            "page": 7,
            "file": "AI - Final - Solution.pdf"
          }
        ],
        "answerImages": [
          {
            "src": "assets/crop/e0q4-a-1.jpg",
            "page": 7,
            "file": "AI - Final - Solution.pdf"
          },
          {
            "src": "assets/crop/e0q4-a-2.jpg",
            "page": 8,
            "file": "AI - Final - Solution.pdf"
          }
        ],
        "answerPdfs": [
          {
            "name": "AI - Final - Solution.pdf",
            "url": "assets/pdf/0.pdf"
          }
        ],
        "answerNote": "برش مستقیم از پاسخنامهٔ اصلی؛ شمارهٔ صفحه برای مراجعه به PDF حفظ شده است."
      },
      {
        "id": "e0q5",
        "number": "5",
        "title": "MDP بازی حدس عدد",
        "scope": "in",
        "topic": "MDP | Policy iteration",
        "answer": "حالت‌ها بازه‌های غیرتهی [l,r] و terminal هستند؛ کنش‌ها حدس k∈[l,r]، هزینه هر حدس −۱ و γ=1. احتمال پایان 1/m، رفتن به بازه چپ (k−l)/m و راست (r−k)/m است. سیاست صعودی: V1 همه حالت‌های غیرپایانی −۱؛ V2 برای اندازه m برابر −1−(m−1)/m است. برای {1,2,3}، Q2 حدس ۱ یا ۳ برابر −۲ و حدس ۲ برابر −5/3 است. پس سیاست جدید از ۲ شروع می‌کند؛ برای n عمومی حدس میانه همان جست‌وجوی دودویی است.",
        "partial": false,
        "questionImages": [
          {
            "src": "assets/crop/e0q5-q-1.jpg",
            "page": 9,
            "file": "AI - Final - Solution.pdf"
          }
        ],
        "answerImages": [
          {
            "src": "assets/crop/e0q5-a-1.jpg",
            "page": 9,
            "file": "AI - Final - Solution.pdf"
          },
          {
            "src": "assets/crop/e0q5-a-2.jpg",
            "page": 10,
            "file": "AI - Final - Solution.pdf"
          },
          {
            "src": "assets/crop/e0q5-a-3.jpg",
            "page": 11,
            "file": "AI - Final - Solution.pdf"
          }
        ],
        "answerPdfs": [
          {
            "name": "AI - Final - Solution.pdf",
            "url": "assets/pdf/0.pdf"
          }
        ],
        "answerNote": "برش مستقیم از پاسخنامهٔ اصلی؛ شمارهٔ صفحه برای مراجعه به PDF حفظ شده است."
      },
      {
        "id": "e0q6",
        "number": "6",
        "title": "Maze؛ Model-based RL و Q-learning",
        "scope": "in",
        "topic": "RL",
        "answer": "الف) T(S4,down,S5)=2/3 و R(S0,right,S1)=1. ب) بازده S0 در سه اپیزود 4.16،7.56،5.16 است؛ V≈5.6267. برای S4 بازده‌ها 4،9،4 و V=17/3. ج) پس از دو اپیزود، Q(S0,right)=0.5، Q(S3,right)=1، Q(S4,down)=−0.5، Q(S5,down)=5، Q(S1,down)=0.5، Q(S7,right)=5؛ بقیه صفر. عامل حریص در S4 یکی از کنش‌های دیگر با Q=0 را به down ترجیح می‌دهد.",
        "partial": false,
        "questionImages": [
          {
            "src": "assets/crop/e0q6-q-1.jpg",
            "page": 12,
            "file": "AI - Final - Solution.pdf"
          }
        ],
        "answerImages": [
          {
            "src": "assets/crop/e0q6-a-1.jpg",
            "page": 12,
            "file": "AI - Final - Solution.pdf"
          },
          {
            "src": "assets/crop/e0q6-a-2.jpg",
            "page": 13,
            "file": "AI - Final - Solution.pdf"
          }
        ],
        "answerPdfs": [
          {
            "name": "AI - Final - Solution.pdf",
            "url": "assets/pdf/0.pdf"
          }
        ],
        "answerNote": "برش مستقیم از پاسخنامهٔ اصلی؛ شمارهٔ صفحه برای مراجعه به PDF حفظ شده است."
      }
    ]
  },
  {
    "id": "e5",
    "year": 1403,
    "season": "بهار",
    "kind": "میان‌ترم",
    "teacher": "محمدحسین رهبان",
    "source": "midterm-solution.pdf",
    "pdf": "assets/pdf/5.pdf",
    "combined": true,
    "questions": [
      {
        "id": "e5q1",
        "number": "1",
        "title": "گزاره‌های جست‌وجو و CSP",
        "scope": "in",
        "topic": "جست‌وجو | CSP",
        "answer": "آ) غلط، در جست‌وجوی درختی مسیرهای متفاوت به یک state می‌رسند. ب) غلط، h ثابت مثبت در هدف بیش‌برآورد می‌کند. ج) SA در T=0 با greedy hill climbing یکسان نیست چون انتخاب همسایه متفاوت است؛ T=∞ معادل random walk با انتخاب همسایه مشابه است. د) برای beam قطعی می‌توان از هر والد K فرزند برتر را نگه داشت ولی برای stochastic beam حذف قطعی مجاز نیست. هـ) حتی با سازگاری کمان ممکن است backtrack لازم باشد. و) قیدهای unary را می‌توان ابتدا با حذف مقادیر ناسازگار اعمال کرد.",
        "partial": false,
        "questionImages": [
          {
            "src": "assets/crop/e5q1-q-1.jpg",
            "page": 1,
            "file": "midterm-solution.pdf"
          }
        ],
        "answerImages": [
          {
            "src": "assets/crop/e5q1-a-1.jpg",
            "page": 1,
            "file": "midterm-solution.pdf"
          },
          {
            "src": "assets/crop/e5q1-a-2.jpg",
            "page": 2,
            "file": "midterm-solution.pdf"
          }
        ],
        "answerPdfs": [
          {
            "name": "midterm-solution.pdf",
            "url": "assets/pdf/5.pdf"
          }
        ],
        "answerNote": "برش مستقیم از پاسخنامهٔ اصلی؛ شمارهٔ صفحه برای مراجعه به PDF حفظ شده است."
      },
      {
        "id": "e5q2",
        "number": "2",
        "title": "جست‌وجوی رمز عبور",
        "scope": "in",
        "topic": "جست‌وجو | ژنتیک",
        "answer": "BFS کوتاه‌ترین رمز معتبر CDBD را می‌یابد. DFS با ترتیب الفبایی، شاخه‌های A را تا عمق مجاز دنبال می‌کند و نخستین هدف الفبایی AAAAABBB است. UCS به‌جای طول، مجموع هزینهٔ حروف را کمینه می‌کند. برای GA کروموزوم رشته، fitness تعداد حروف صحیح یا معیار نزدیکی، crossover برش رشته و mutation تغییر حرف است. جدول هزینه و نتیجه دقیق UCS در پاسخنامه است.",
        "partial": true,
        "questionImages": [
          {
            "src": "assets/crop/e5q2-q-1.jpg",
            "page": 3,
            "file": "midterm-solution.pdf"
          }
        ],
        "answerImages": [
          {
            "src": "assets/crop/e5q2-a-1.jpg",
            "page": 3,
            "file": "midterm-solution.pdf"
          }
        ],
        "answerPdfs": [
          {
            "name": "midterm-solution.pdf",
            "url": "assets/pdf/5.pdf"
          }
        ],
        "answerNote": "برش مستقیم از پاسخنامهٔ اصلی؛ شمارهٔ صفحه برای مراجعه به PDF حفظ شده است."
      },
      {
        "id": "e5q3",
        "number": "3",
        "title": "هرس درخت دارای گره شانس",
        "scope": "in",
        "topic": "بازی خصمانه",
        "answer": "در گره chance مقدار امید ریاضی فرزندان است. برای دو شکل نخست می‌توان با دادن مقدار مناسب به برگ‌های قبلی، آستانهٔ min/max را ایجاد کرد و شاخهٔ مشخص‌شده را قطع کرد؛ در شکل سوم، چون مقادیر حقیقی بدون کران‌اند، فرزند دیده‌نشدهٔ chance می‌تواند امید را دلخواه تغییر دهد، پس هرس موردنظر ممکن نیست. نمونهٔ عددی دو شکل در تصویر پاسخنامه است.",
        "partial": true,
        "questionImages": [
          {
            "src": "assets/crop/e5q3-q-1.jpg",
            "page": 3,
            "file": "midterm-solution.pdf"
          },
          {
            "src": "assets/crop/e5q3-q-2.jpg",
            "page": 4,
            "file": "midterm-solution.pdf"
          }
        ],
        "answerImages": [
          {
            "src": "assets/crop/e5q3-a-1.jpg",
            "page": 3,
            "file": "midterm-solution.pdf"
          },
          {
            "src": "assets/crop/e5q3-a-2.jpg",
            "page": 4,
            "file": "midterm-solution.pdf"
          }
        ],
        "answerPdfs": [
          {
            "name": "midterm-solution.pdf",
            "url": "assets/pdf/5.pdf"
          }
        ],
        "answerNote": "برش مستقیم از پاسخنامهٔ اصلی؛ شمارهٔ صفحه برای مراجعه به PDF حفظ شده است."
      },
      {
        "id": "e5q4",
        "number": "4",
        "title": "استقلال شرطی در شبکه بیزی",
        "scope": "out",
        "topic": "شبکه بیزی",
        "answer": "برای هر جفت، تمام مسیرهای بدون جهت را بررسی کن: زنجیره و fork با مشاهدهٔ گره میانی مسدود، collider فقط با مشاهده خود یا نواده‌اش باز می‌شود. در بخش اثبات، ویژگی local Markov می‌گوید X مستقل از غیرنوادگانش به شرط والدهای X است. اثبات با تجزیهٔ توزیع DAG و حذف نوادگان به ترتیب توپولوژیک معکوس انجام می‌شود.",
        "partial": true,
        "questionImages": [
          {
            "src": "assets/crop/e5q4-q-1.jpg",
            "page": 4,
            "file": "midterm-solution.pdf"
          },
          {
            "src": "assets/crop/e5q4-q-2.jpg",
            "page": 5,
            "file": "midterm-solution.pdf"
          }
        ],
        "answerImages": [
          {
            "src": "assets/crop/e5q4-a-1.jpg",
            "page": 5,
            "file": "midterm-solution.pdf"
          }
        ],
        "answerPdfs": [
          {
            "name": "midterm-solution.pdf",
            "url": "assets/pdf/5.pdf"
          }
        ],
        "answerNote": "برش مستقیم از پاسخنامهٔ اصلی؛ شمارهٔ صفحه برای مراجعه به PDF حفظ شده است."
      },
      {
        "id": "e5q5",
        "number": "5",
        "title": "احتمال توأم و شرطی شبکه بیزی",
        "scope": "out",
        "topic": "شبکه بیزی",
        "answer": "فاکتورگیری P(E,M,B,S)=P(E)P(M)P(B|M)P(S|E,M). الف) 0.6×0.9×0.9×0.9=0.4374. ب) P(b+)=0.1×1+0.9×0.1=0.19. ج) P(m+|b+)=0.1/0.19=10/19. برای سایر بخش‌ها، متغیرهای نامشهود را جمع زده و بر احتمال شواهد تقسیم کن.",
        "partial": true,
        "questionImages": [
          {
            "src": "assets/crop/e5q5-q-1.jpg",
            "page": 5,
            "file": "midterm-solution.pdf"
          }
        ],
        "answerImages": [
          {
            "src": "assets/crop/e5q5-a-1.jpg",
            "page": 5,
            "file": "midterm-solution.pdf"
          },
          {
            "src": "assets/crop/e5q5-a-2.jpg",
            "page": 6,
            "file": "midterm-solution.pdf"
          }
        ],
        "answerPdfs": [
          {
            "name": "midterm-solution.pdf",
            "url": "assets/pdf/5.pdf"
          }
        ],
        "answerNote": "برش مستقیم از پاسخنامهٔ اصلی؛ شمارهٔ صفحه برای مراجعه به PDF حفظ شده است."
      },
      {
        "id": "e5q6",
        "number": "6",
        "title": "جهت‌دهی گراف با شرط‌های استقلال",
        "scope": "out",
        "topic": "شبکه بیزی | 2-SAT",
        "answer": "هر یال مجهول را متغیر بولی جهت در نظر بگیر. شرط باز/بسته بودن مسیر با وضعیت collider یا non-collider به قیود روی جهت‌ها تبدیل می‌شود. قیود دوتایی را با implication graph نمایش بده؛ اگر متغیر و نقیضش در یک SCC باشند ناممکن است. SCC در O(n+m) محاسبه می‌شود؛ تبدیل دقیق ساختار خاص گراف در پاسخنامه است.",
        "partial": true,
        "questionImages": [
          {
            "src": "assets/crop/e5q6-q-1.jpg",
            "page": 6,
            "file": "midterm-solution.pdf"
          }
        ],
        "answerImages": [
          {
            "src": "assets/crop/e5q6-a-1.jpg",
            "page": 6,
            "file": "midterm-solution.pdf"
          }
        ],
        "answerPdfs": [
          {
            "name": "midterm-solution.pdf",
            "url": "assets/pdf/5.pdf"
          }
        ],
        "answerNote": "برش مستقیم از پاسخنامهٔ اصلی؛ شمارهٔ صفحه برای مراجعه به PDF حفظ شده است."
      }
    ]
  },
  {
    "id": "e3",
    "year": 1402,
    "season": "بهار",
    "kind": "میان‌ترم",
    "teacher": "محمدحسین رهبان",
    "source": "Midterm-Solution 2.pdf",
    "pdf": "assets/pdf/3.pdf",
    "combined": true,
    "questions": [
      {
        "id": "e3q1",
        "number": "1",
        "title": "سؤالات کوتاه محلی، CSP، MDP و تونل",
        "scope": "in",
        "topic": "جست‌وجو | CSP | MDP",
        "answer": "آ) با جمعیت یک‌عضوی، crossover بی‌اثر است؛ با جهش تصادفی و پذیرش همه، SA با T=∞ همان random walk می‌شود (با فرض توزیع جهش یکسان). ب) خیر، strong k-consistency همه مراتب پایین را تضمین می‌کند. ج) بیان پیچیدگی بدون تعیین روش ارزیابی درست نیست؛ ارزیابی خطی دقیق O(S³) و improvement برابر O(S²A) است. د) برای تونل اختیاری، کمینهٔ فاصله منهتن مستقیم و مسیر منهتن تا ورودی تونل به‌اضافه هزینه تونل (و فاصله تا هدف در صورت لزوم) کران پایین است.",
        "partial": true,
        "questionImages": [
          {
            "src": "assets/crop/e3q1-q-1.jpg",
            "page": 1,
            "file": "Midterm-Solution 2.pdf"
          }
        ],
        "answerImages": [
          {
            "src": "assets/crop/e3q1-a-1.jpg",
            "page": 1,
            "file": "Midterm-Solution 2.pdf"
          },
          {
            "src": "assets/crop/e3q1-a-2.jpg",
            "page": 2,
            "file": "Midterm-Solution 2.pdf"
          }
        ],
        "answerPdfs": [
          {
            "name": "Midterm-Solution 2.pdf",
            "url": "assets/pdf/3.pdf"
          }
        ],
        "answerNote": "برش مستقیم از پاسخنامهٔ اصلی؛ شمارهٔ صفحه برای مراجعه به PDF حفظ شده است."
      },
      {
        "id": "e3q2",
        "number": "2",
        "title": "Fitness و crossover کروموزوم‌ها",
        "scope": "in",
        "topic": "الگوریتم ژنتیک",
        "answer": "با جایگذاری در f، fitness چهار رشته به‌ترتیب 12,4,3,18 و مجموع 37 است؛ احتمال‌ها 12/37،4/37،3/37،18/37. برش وسط x1 و x4: 24513621 و 12903892. برش دونقطه‌ای طبق شکل/شرط صورت سؤال در پاسخنامه آمده است.",
        "partial": true,
        "questionImages": [
          {
            "src": "assets/crop/e3q2-q-1.jpg",
            "page": 2,
            "file": "Midterm-Solution 2.pdf"
          }
        ],
        "answerImages": [
          {
            "src": "assets/crop/e3q2-a-1.jpg",
            "page": 2,
            "file": "Midterm-Solution 2.pdf"
          },
          {
            "src": "assets/crop/e3q2-a-2.jpg",
            "page": 3,
            "file": "Midterm-Solution 2.pdf"
          }
        ],
        "answerPdfs": [
          {
            "name": "Midterm-Solution 2.pdf",
            "url": "assets/pdf/3.pdf"
          }
        ],
        "answerNote": "برش مستقیم از پاسخنامهٔ اصلی؛ شمارهٔ صفحه برای مراجعه به PDF حفظ شده است."
      },
      {
        "id": "e3q3",
        "number": "3",
        "title": "اثبات محدب بودن مجموعه‌ها",
        "scope": "in",
        "topic": "جست‌وجوی پیوسته",
        "answer": "الف) اگر ||x1||≤t1 و ||x2||≤t2، از نابرابری مثلثی ||λx1+(1−λ)x2||≤λt1+(1−λ)t2، پس epigraph نرم محدب است. ب) ترکیب محدب دو چگالی نامنفی و انتگرالش λ+(1−λ)=1 است، پس مجموعهٔ چگالی‌ها محدب است.",
        "partial": false,
        "questionImages": [
          {
            "src": "assets/crop/e3q3-q-1.jpg",
            "page": 3,
            "file": "Midterm-Solution 2.pdf"
          }
        ],
        "answerImages": [
          {
            "src": "assets/crop/e3q3-a-1.jpg",
            "page": 3,
            "file": "Midterm-Solution 2.pdf"
          }
        ],
        "answerPdfs": [
          {
            "name": "Midterm-Solution 2.pdf",
            "url": "assets/pdf/3.pdf"
          }
        ],
        "answerNote": "برش مستقیم از پاسخنامهٔ اصلی؛ شمارهٔ صفحه برای مراجعه به PDF حفظ شده است."
      },
      {
        "id": "e3q4",
        "number": "4",
        "title": "minimax و alpha-beta",
        "scope": "in",
        "topic": "بازی خصمانه",
        "answer": "مقدار برگ‌ها را از پایین به بالا به min/max منتقل کن. در پیمایش چپ به راست، α بهترین تضمین MAX و β بهترین تضمین MIN است. در هر گره α≥β شد، فرزندان باقی‌مانده حذف می‌شوند. مقداردهی عددی و شاخه‌های هرس در تصویر پاسخنامه این سؤال ثبت شده‌اند.",
        "partial": true,
        "questionImages": [
          {
            "src": "assets/crop/e3q4-q-1.jpg",
            "page": 4,
            "file": "Midterm-Solution 2.pdf"
          }
        ],
        "answerImages": [
          {
            "src": "assets/crop/e3q4-a-1.jpg",
            "page": 4,
            "file": "Midterm-Solution 2.pdf"
          }
        ],
        "answerPdfs": [
          {
            "name": "Midterm-Solution 2.pdf",
            "url": "assets/pdf/3.pdf"
          }
        ],
        "answerNote": "برش مستقیم از پاسخنامهٔ اصلی؛ شمارهٔ صفحه برای مراجعه به PDF حفظ شده است."
      },
      {
        "id": "e3q5",
        "number": "5",
        "title": "رمز جمع TWO + TWO = FOUR",
        "scope": "in",
        "topic": "CSP",
        "answer": "دامنه هر حرف ۰ تا ۹ با all-different و T,F≠0. متغیرهای carry برابر ۰ یا ۱. قیود O+O=R+10C1، C1+2W=U+10C2، C2+2T=O+10C3، F=C3؛ چون حاصل ۴رقمی است F=1. یک جواب معتبر 734+734=1468 است. با MRV ابتدا دامنه کمینه و با LCV مقدار با کمترین حذف را بگیر؛ درخت دقیق انتخاب‌ها در پاسخنامه است.",
        "partial": true,
        "questionImages": [
          {
            "src": "assets/crop/e3q5-q-1.jpg",
            "page": 5,
            "file": "Midterm-Solution 2.pdf"
          }
        ],
        "answerImages": [
          {
            "src": "assets/crop/e3q5-a-1.jpg",
            "page": 5,
            "file": "Midterm-Solution 2.pdf"
          },
          {
            "src": "assets/crop/e3q5-a-2.jpg",
            "page": 6,
            "file": "Midterm-Solution 2.pdf"
          }
        ],
        "answerPdfs": [
          {
            "name": "Midterm-Solution 2.pdf",
            "url": "assets/pdf/3.pdf"
          }
        ],
        "answerNote": "برش مستقیم از پاسخنامهٔ اصلی؛ شمارهٔ صفحه برای مراجعه به PDF حفظ شده است."
      },
      {
        "id": "e3q6",
        "number": "6",
        "title": "اثر افزودن ثابت به تمام پاداش‌ها",
        "scope": "in",
        "topic": "MDP",
        "answer": "برای افق نامتناهی تنزیلی و هر سیاست π، به بازده مسیر εΣγ^t=ε/(1−γ) افزوده می‌شود. پس V̂π=Vπ+ε/(1−γ)، و با ماکزیمم‌گیری V̂*=V*+ε/(1−γ). تمام Qها هم به یک اندازه منتقل می‌شوند، بنابراین argmax و سیاست‌های بهینه تغییر نمی‌کنند.",
        "partial": false,
        "questionImages": [
          {
            "src": "assets/crop/e3q6-q-1.jpg",
            "page": 6,
            "file": "Midterm-Solution 2.pdf"
          }
        ],
        "answerImages": [
          {
            "src": "assets/crop/e3q6-a-1.jpg",
            "page": 6,
            "file": "Midterm-Solution 2.pdf"
          }
        ],
        "answerPdfs": [
          {
            "name": "Midterm-Solution 2.pdf",
            "url": "assets/pdf/3.pdf"
          }
        ],
        "answerNote": "برش مستقیم از پاسخنامهٔ اصلی؛ شمارهٔ صفحه برای مراجعه به PDF حفظ شده است."
      },
      {
        "id": "e3q7",
        "number": "7",
        "title": "MDP انتخاب حوزه تحصیلی حسین",
        "scope": "in",
        "topic": "MDP | Policy iteration",
        "answer": "حالت‌ها پنج حوزه، کنش انتخاب مقصد، T از جدول احتمال و R پاداش ورود است. برای سیاست اولیه، دستگاه Vπ(s)=Σs′T(s,π(s),s′)[R(s,π(s),s′)+γVπ(s′)] را حل کن؛ برای بهبود، Q هر کنش را با همین V بساز و argmax بگیر. سپس ارزیابی و بهبود تکرار می‌شود. جدول عددی هر مرحله در تصویر رسمی است.",
        "partial": true,
        "questionImages": [
          {
            "src": "assets/crop/e3q7-q-1.jpg",
            "page": 6,
            "file": "Midterm-Solution 2.pdf"
          },
          {
            "src": "assets/crop/e3q7-q-2.jpg",
            "page": 7,
            "file": "Midterm-Solution 2.pdf"
          }
        ],
        "answerImages": [
          {
            "src": "assets/crop/e3q7-a-1.jpg",
            "page": 7,
            "file": "Midterm-Solution 2.pdf"
          },
          {
            "src": "assets/crop/e3q7-a-2.jpg",
            "page": 8,
            "file": "Midterm-Solution 2.pdf"
          }
        ],
        "answerPdfs": [
          {
            "name": "Midterm-Solution 2.pdf",
            "url": "assets/pdf/3.pdf"
          }
        ],
        "answerNote": "برش مستقیم از پاسخنامهٔ اصلی؛ شمارهٔ صفحه برای مراجعه به PDF حفظ شده است."
      }
    ]
  },
  {
    "id": "e2",
    "year": 1402,
    "season": "بهار",
    "kind": "پایان‌ترم",
    "teacher": "محمدحسین رهبان",
    "source": "Final-Solution.pdf",
    "pdf": "assets/pdf/2.pdf",
    "combined": true,
    "questions": [
      {
        "id": "e2q1",
        "number": "1",
        "title": "کوتاه‌پاسخ شبکه عصبی و احتمال",
        "scope": "out",
        "topic": "یادگیری ماشین",
        "answer": "الف) غلط؛ pooling وزن ندارد ولی گرادیان را به لایه قبلی عبور می‌دهد. ب) درست؛ وزن بزرگ tanh را اشباع و گرادیان را کوچک می‌کند. ج) فراوانی شرطی با داده کم ناپایدار است؛ smoothing مفید است. د) برای کنترل overfitting پیچیدگی مدل و regularization را تنظیم کن؛ جزئیات روش‌های خواسته‌شده در تصویر پاسخنامه است.",
        "partial": true,
        "questionImages": [
          {
            "src": "assets/crop/e2q1-q-1.jpg",
            "page": 1,
            "file": "Final-Solution.pdf"
          }
        ],
        "answerImages": [
          {
            "src": "assets/crop/e2q1-a-1.jpg",
            "page": 1,
            "file": "Final-Solution.pdf"
          },
          {
            "src": "assets/crop/e2q1-a-2.jpg",
            "page": 2,
            "file": "Final-Solution.pdf"
          }
        ],
        "answerPdfs": [
          {
            "name": "Final-Solution.pdf",
            "url": "assets/pdf/2.pdf"
          }
        ],
        "answerNote": "برش مستقیم از پاسخنامهٔ اصلی؛ شمارهٔ صفحه برای مراجعه به PDF حفظ شده است."
      },
      {
        "id": "e2q2",
        "number": "2",
        "title": "ساخت شبکه عصبی برای عبارت منطقی",
        "scope": "out",
        "topic": "شبکه عصبی",
        "answer": "با H(z)=1 برای z>0: A=H(x−y+0.5)، B=H(1.5−m−n). XOR را با u=H(A−B−0.5)، v=H(B−A−0.5)، خروجی H(u+v−0.5) بساز. این وزن‌ها دقیقاً جدول درستی را می‌سازند.",
        "partial": false,
        "questionImages": [
          {
            "src": "assets/crop/e2q2-q-1.jpg",
            "page": 2,
            "file": "Final-Solution.pdf"
          }
        ],
        "answerImages": [
          {
            "src": "assets/crop/e2q2-a-1.jpg",
            "page": 2,
            "file": "Final-Solution.pdf"
          },
          {
            "src": "assets/crop/e2q2-a-2.jpg",
            "page": 3,
            "file": "Final-Solution.pdf"
          }
        ],
        "answerPdfs": [
          {
            "name": "Final-Solution.pdf",
            "url": "assets/pdf/2.pdf"
          }
        ],
        "answerNote": "برش مستقیم از پاسخنامهٔ اصلی؛ شمارهٔ صفحه برای مراجعه به PDF حفظ شده است."
      },
      {
        "id": "e2q3",
        "number": "3",
        "title": "رگرسیون خطی و Ridge",
        "scope": "out",
        "topic": "رگرسیون",
        "answer": "J=||y−Xw||²؛ مشتق 2Xᵀ(Xw−y)=0. اگر معکوس وجود داشته باشد w=(XᵀX)⁻¹Xᵀy. در حالت تکین یا بدشرط Ridge با λ>0 می‌دهد w=(XᵀX+λI)⁻¹Xᵀy و وزن‌های بزرگ را جریمه می‌کند.",
        "partial": false,
        "questionImages": [
          {
            "src": "assets/crop/e2q3-q-1.jpg",
            "page": 3,
            "file": "Final-Solution.pdf"
          }
        ],
        "answerImages": [
          {
            "src": "assets/crop/e2q3-a-1.jpg",
            "page": 4,
            "file": "Final-Solution.pdf"
          }
        ],
        "answerPdfs": [
          {
            "name": "Final-Solution.pdf",
            "url": "assets/pdf/2.pdf"
          }
        ],
        "answerNote": "برش مستقیم از پاسخنامهٔ اصلی؛ شمارهٔ صفحه برای مراجعه به PDF حفظ شده است."
      },
      {
        "id": "e2q4",
        "number": "4",
        "title": "درخت تصمیم و دقت",
        "scope": "out",
        "topic": "درخت تصمیم",
        "answer": "آنتروپی هر گره −Σp log₂p و IG اختلاف آنتروپی والد با میانگین وزنی فرزندان است. دقت برابر مجموع طبقه‌بندی‌های صحیح برگ‌ها تقسیم بر کل داده‌هاست. رشد بیشتر درخت می‌تواند دقت آموزش را بالا ببرد ولی overfitting ایجاد کند؛ pruning بر اساس validation جایگزین است. اعداد از تصویر پاسخنامه خوانده می‌شوند.",
        "partial": true,
        "questionImages": [
          {
            "src": "assets/crop/e2q4-q-1.jpg",
            "page": 4,
            "file": "Final-Solution.pdf"
          },
          {
            "src": "assets/crop/e2q4-q-2.jpg",
            "page": 5,
            "file": "Final-Solution.pdf"
          }
        ],
        "answerImages": [
          {
            "src": "assets/crop/e2q4-a-1.jpg",
            "page": 5,
            "file": "Final-Solution.pdf"
          }
        ],
        "answerPdfs": [
          {
            "name": "Final-Solution.pdf",
            "url": "assets/pdf/2.pdf"
          }
        ],
        "answerNote": "برش مستقیم از پاسخنامهٔ اصلی؛ شمارهٔ صفحه برای مراجعه به PDF حفظ شده است."
      },
      {
        "id": "e2q5",
        "number": "5",
        "title": "زنجیره مارکوف شادی و غم",
        "scope": "out",
        "topic": "زنجیره مارکوف",
        "answer": "طول گروه‌های شادی Geometric(0.5) با میانگین ۲ و غم Geometric(0.25) با میانگین ۴ است. در بلندمدت تعداد گروه‌های هر نوع تقریباً برابر است؛ میانگین طول گروه به (2+4)/2=3 همگرا می‌شود. این نتیجه به معنی ماندن دائمی در شادی نیست.",
        "partial": false,
        "questionImages": [
          {
            "src": "assets/crop/e2q5-q-1.jpg",
            "page": 6,
            "file": "Final-Solution.pdf"
          }
        ],
        "answerImages": [
          {
            "src": "assets/crop/e2q5-a-1.jpg",
            "page": 6,
            "file": "Final-Solution.pdf"
          }
        ],
        "answerPdfs": [
          {
            "name": "Final-Solution.pdf",
            "url": "assets/pdf/2.pdf"
          }
        ],
        "answerNote": "برش مستقیم از پاسخنامهٔ اصلی؛ شمارهٔ صفحه برای مراجعه به PDF حفظ شده است."
      },
      {
        "id": "e2q6",
        "number": "6",
        "title": "Forward و Backprop شبکه ReLU",
        "scope": "out",
        "topic": "شبکه عصبی",
        "answer": "هر نورون z=Σwx+b و خروجی max(0,z). MSE=(Σ(o−t)²)/2 برای دو خروجی. برای وزن w21 مشتق زنجیره‌ای تمام مسیرهای مؤثر آن به خروجی‌ها را جمع کن و w جدید=w قدیم−0.1×∂L/∂w21. مقادیر عددی از جدول و تصاویر پاسخنامه این سؤال مشخص‌اند.",
        "partial": true,
        "questionImages": [
          {
            "src": "assets/crop/e2q6-q-1.jpg",
            "page": 6,
            "file": "Final-Solution.pdf"
          },
          {
            "src": "assets/crop/e2q6-q-2.jpg",
            "page": 7,
            "file": "Final-Solution.pdf"
          }
        ],
        "answerImages": [
          {
            "src": "assets/crop/e2q6-a-1.jpg",
            "page": 7,
            "file": "Final-Solution.pdf"
          },
          {
            "src": "assets/crop/e2q6-a-2.jpg",
            "page": 8,
            "file": "Final-Solution.pdf"
          }
        ],
        "answerPdfs": [
          {
            "name": "Final-Solution.pdf",
            "url": "assets/pdf/2.pdf"
          }
        ],
        "answerNote": "برش مستقیم از پاسخنامهٔ اصلی؛ شمارهٔ صفحه برای مراجعه به PDF حفظ شده است."
      }
    ]
  },
  {
    "id": "e4",
    "year": 1400,
    "season": "پاییز",
    "kind": "میان‌ترم (نسخه دیگر)",
    "teacher": "محمدحسین رهبان",
    "source": "midterm-sol3.pdf",
    "pdf": "assets/pdf/4.pdf",
    "combined": true,
    "questions": [
      {
        "id": "e4q1",
        "number": "1",
        "title": "کوتاه‌پاسخ عامل، محدب، A*، SA و بازی",
        "scope": "in",
        "topic": "عامل | جست‌وجو | CSP | بازی",
        "answer": "آ) غلط؛ معیار عملکرد دنبالهٔ وضعیت‌های محیط را می‌سنجد. ب) درست؛ تعریف تحدب با λ=(b−x)/(b−a). ج) h=k ثابت ترتیب f را مانند UCS می‌کند، پس با شرایط UCS بهینه است، هرچند h هدف صفر نیست. د) غلط؛ دمای آغاز و برنامه سردسازی مؤثرند. هـ) AC در CSP درختی با دامنه‌های غیرتهی امکان حل بدون پس‌گرد را می‌دهد. و) در بازی با حریف غیرمنطقی، بهینه‌بودن minimax برای مدل حریف تضمین نمی‌شود.",
        "partial": false,
        "questionImages": [
          {
            "src": "assets/crop/e4q1-q-1.jpg",
            "page": 1,
            "file": "midterm-sol3.pdf"
          }
        ],
        "answerImages": [
          {
            "src": "assets/crop/e4q1-a-1.jpg",
            "page": 2,
            "file": "midterm-sol3.pdf"
          }
        ],
        "answerPdfs": [
          {
            "name": "midterm-sol3.pdf",
            "url": "assets/pdf/4.pdf"
          }
        ],
        "answerNote": "برش مستقیم از پاسخنامهٔ اصلی؛ شمارهٔ صفحه برای مراجعه به PDF حفظ شده است."
      },
      {
        "id": "e4q2",
        "number": "2",
        "title": "بازی مهره‌های روی دایره",
        "scope": "in",
        "topic": "جست‌وجو | heuristic",
        "answer": "حالت یک n-تایی از جایگاه‌های متمایز در 2n خانه است؛ تعداد (2n)!/n!. اعمال، حرکت‌های همزمان مجاز بدون برخوردند. کران پایین هزینه را از فاصلهٔ دوری هر مهره تا مقصد با صرف‌نظر از برخوردها بساز؛ اگر هزینه حرکت جمع شود، مجموع کمینه فاصله‌ها و اگر زمان همزمان باشد، بیشینه فاصله‌ها کران پایین است. سازگاری با نابرابری مثلثی فاصله و هزینه هر حرکت بررسی می‌شود.",
        "partial": true,
        "questionImages": [
          {
            "src": "assets/crop/e4q2-q-1.jpg",
            "page": 2,
            "file": "midterm-sol3.pdf"
          },
          {
            "src": "assets/crop/e4q2-q-2.jpg",
            "page": 3,
            "file": "midterm-sol3.pdf"
          }
        ],
        "answerImages": [
          {
            "src": "assets/crop/e4q2-a-1.jpg",
            "page": 3,
            "file": "midterm-sol3.pdf"
          },
          {
            "src": "assets/crop/e4q2-a-2.jpg",
            "page": 4,
            "file": "midterm-sol3.pdf"
          }
        ],
        "answerPdfs": [
          {
            "name": "midterm-sol3.pdf",
            "url": "assets/pdf/4.pdf"
          }
        ],
        "answerNote": "برش مستقیم از پاسخنامهٔ اصلی؛ شمارهٔ صفحه برای مراجعه به PDF حفظ شده است."
      },
      {
        "id": "e4q3",
        "number": "3",
        "title": "جمعیت ژنتیک و نقطه برش",
        "scope": "in",
        "topic": "الگوریتم ژنتیک",
        "answer": "fitness تعداد ۱هاست. بیشینه در a=2، b=2، c=3. برای تعیین نقاط برش بهتر، تعداد یک‌های فرزند حاصل از prefix والد اول و suffix والد دوم را برای تمام برش‌های ۱ تا ۷ حساب کن؛ برشی که بیش از ۲ یک بدهد بهتر است (تصویر پاسخنامه نقاط را نشان می‌دهد).",
        "partial": true,
        "questionImages": [
          {
            "src": "assets/crop/e4q3-q-1.jpg",
            "page": 4,
            "file": "midterm-sol3.pdf"
          }
        ],
        "answerImages": [
          {
            "src": "assets/crop/e4q3-a-1.jpg",
            "page": 4,
            "file": "midterm-sol3.pdf"
          }
        ],
        "answerPdfs": [
          {
            "name": "midterm-sol3.pdf",
            "url": "assets/pdf/4.pdf"
          }
        ],
        "answerNote": "برش مستقیم از پاسخنامهٔ اصلی؛ شمارهٔ صفحه برای مراجعه به PDF حفظ شده است."
      },
      {
        "id": "e4q4",
        "number": "4",
        "title": "تحدب و دو گام Gradient Descent",
        "scope": "in",
        "topic": "جست‌وجوی پیوسته",
        "answer": "f(x)=x ln x دارای f″=1/x>0 است. ||Ax−b||² هسین 2AᵀA نیمه‌مثبت دارد. برای exp(wᵀx)، ∇f=exp(wᵀx)w و Hessian=exp(wᵀx)wwᵀ نیمه‌مثبت است. دو گام با x←x−10exp(wᵀx)w و مقادیر داده‌شده انجام می‌شود؛ عدد دقیق در تصویر رسمی است.",
        "partial": true,
        "questionImages": [
          {
            "src": "assets/crop/e4q4-q-1.jpg",
            "page": 5,
            "file": "midterm-sol3.pdf"
          }
        ],
        "answerImages": [
          {
            "src": "assets/crop/e4q4-a-1.jpg",
            "page": 5,
            "file": "midterm-sol3.pdf"
          },
          {
            "src": "assets/crop/e4q4-a-2.jpg",
            "page": 6,
            "file": "midterm-sol3.pdf"
          }
        ],
        "answerPdfs": [
          {
            "name": "midterm-sol3.pdf",
            "url": "assets/pdf/4.pdf"
          }
        ],
        "answerNote": "برش مستقیم از پاسخنامهٔ اصلی؛ شمارهٔ صفحه برای مراجعه به PDF حفظ شده است."
      },
      {
        "id": "e4q5",
        "number": "5",
        "title": "چیدمان کلاس با فاصله دو متر",
        "scope": "in",
        "topic": "CSP",
        "answer": "برای هر دانشجو متغیر مکان (x,y) در فضای کلاس؛ شرایط ماسک و واکسن قیود unary و برای هر دو نفر فاصله اقلیدسی ≥2 قید دوتایی است. در مربع ۴×۴، هشت نقطه روی شبکه {0,2,4}² با حذف نقطه مرکز، جواب معتبرند؛ فاصله هر دو حداقل ۲ است.",
        "partial": false,
        "questionImages": [
          {
            "src": "assets/crop/e4q5-q-1.jpg",
            "page": 6,
            "file": "midterm-sol3.pdf"
          },
          {
            "src": "assets/crop/e4q5-q-2.jpg",
            "page": 7,
            "file": "midterm-sol3.pdf"
          }
        ],
        "answerImages": [
          {
            "src": "assets/crop/e4q5-a-1.jpg",
            "page": 7,
            "file": "midterm-sol3.pdf"
          }
        ],
        "answerPdfs": [
          {
            "name": "midterm-sol3.pdf",
            "url": "assets/pdf/4.pdf"
          }
        ],
        "answerNote": "برش مستقیم از پاسخنامهٔ اصلی؛ شمارهٔ صفحه برای مراجعه به PDF حفظ شده است."
      },
      {
        "id": "e4q6",
        "number": "6",
        "title": "جدول α، β و مقدار گره‌ها",
        "scope": "in",
        "topic": "بازی خصمانه",
        "answer": "از ریشه MAX با α=−∞، β=+∞ شروع کن. در MAX مقدار و α را بالا ببر؛ در MIN مقدار و β را پایین بیاور. هر زمان α≥β شد، یال‌های بعدی هرس می‌شوند. برای گره‌های هرس‌شده x,x,x بنویس. جدول عددی کامل در تصویر انتهایی پاسخنامه است.",
        "partial": true,
        "questionImages": [
          {
            "src": "assets/crop/e4q6-q-1.jpg",
            "page": 7,
            "file": "midterm-sol3.pdf"
          },
          {
            "src": "assets/crop/e4q6-q-2.jpg",
            "page": 8,
            "file": "midterm-sol3.pdf"
          }
        ],
        "answerImages": [
          {
            "src": "assets/crop/e4q6-a-1.jpg",
            "page": 8,
            "file": "midterm-sol3.pdf"
          }
        ],
        "answerPdfs": [
          {
            "name": "midterm-sol3.pdf",
            "url": "assets/pdf/4.pdf"
          }
        ],
        "answerNote": "برش مستقیم از پاسخنامهٔ اصلی؛ شمارهٔ صفحه برای مراجعه به PDF حفظ شده است."
      }
    ]
  },
  {
    "id": "e15",
    "year": 1400,
    "season": "پاییز",
    "kind": "میان‌ترم",
    "teacher": "محمدحسین رهبان",
    "source": "midterm (1).pdf",
    "pdf": "assets/pdf/15.pdf",
    "combined": false,
    "questions": [
      {
        "id": "e15q1",
        "number": "کوتاه 1",
        "title": "درست/نادرست کوتاه",
        "scope": "in",
        "topic": "جست‌وجو",
        "answer": "آ) الزاماً درست نیست؛ تساوی f=C* و ترتیب tie-breaking می‌تواند تعداد بسط‌ها را تغییر دهد. ب) درست، DFS نوع best-first با اولویت بیشترین عمق و ترتیب مناسب است. ج) O(bk) برای ساخت یک سطح است؛ زمان کل به تعداد سطوح هم وابسته است، و ذخیره همه فرزندان O(bk) حافظه می‌خواهد.",
        "partial": false,
        "questionImages": [
          {
            "src": "assets/crop/e15q1-q-1.jpg",
            "page": 1,
            "file": "midterm (1).pdf"
          }
        ],
        "answerImages": [
          {
            "src": "assets/crop/e15q1-a-1.jpg",
            "page": 1,
            "file": "midterm-sol (2).pdf"
          }
        ],
        "answerPdfs": [
          {
            "name": "midterm-sol (2).pdf",
            "url": "assets/pdf/16.pdf"
          }
        ],
        "answerNote": "برش مستقیم از پاسخنامهٔ اصلی؛ شمارهٔ صفحه برای مراجعه به PDF حفظ شده است."
      },
      {
        "id": "e15q2",
        "number": "کوتاه 2",
        "title": "Backtracking و AC-3",
        "scope": "in",
        "topic": "CSP",
        "answer": "بدترین حالت درخت جست‌وجو حداکثر 1+d+…+dⁿ گره دارد، بنابراین O(dⁿ). MRV/LCV/AC در عمل مفیدند ولی نمایی‌بودن حالت کلی را حذف نمی‌کنند. AC-3 عمومی O(ed³) است و در درخت e=O(n)، پس O(nd³)؛ الگوریتم ویژهٔ CSP درختی O(nd²) است.",
        "partial": false,
        "questionImages": [
          {
            "src": "assets/crop/e15q2-q-1.jpg",
            "page": 2,
            "file": "midterm (1).pdf"
          }
        ],
        "answerImages": [
          {
            "src": "assets/crop/e15q2-a-1.jpg",
            "page": 2,
            "file": "midterm-sol (2).pdf"
          }
        ],
        "answerPdfs": [
          {
            "name": "midterm-sol (2).pdf",
            "url": "assets/pdf/16.pdf"
          }
        ],
        "answerNote": "برش مستقیم از پاسخنامهٔ اصلی؛ شمارهٔ صفحه برای مراجعه به PDF حفظ شده است."
      },
      {
        "id": "e15q3",
        "number": "تشریحی 1",
        "title": "PacMan چندعامله",
        "scope": "in",
        "topic": "جست‌وجو | heuristic",
        "answer": "حالت (p1,…,pn)، حداکثر mⁿ حالت، branching≤5ⁿ. UCS گرافی هر حالت را در شرایط هزینه مثبت حداکثر یک‌بار بسط می‌دهد. h نصف بیشینه گسترهٔ x و y است؛ در هر گام هر گستره حداکثر ۲ کم می‌شود، پس h حداکثر ۱ کاهش می‌یابد و هم admissible و هم consistent است.",
        "partial": false,
        "questionImages": [
          {
            "src": "assets/crop/e15q3-q-1.jpg",
            "page": 3,
            "file": "midterm (1).pdf"
          }
        ],
        "answerImages": [
          {
            "src": "assets/crop/e15q3-a-1.jpg",
            "page": 3,
            "file": "midterm-sol (2).pdf"
          }
        ],
        "answerPdfs": [
          {
            "name": "midterm-sol (2).pdf",
            "url": "assets/pdf/16.pdf"
          }
        ],
        "answerNote": "برش مستقیم از پاسخنامهٔ اصلی؛ شمارهٔ صفحه برای مراجعه به PDF حفظ شده است."
      },
      {
        "id": "e15q4",
        "number": "تشریحی 2",
        "title": "تحدب جمع و max توابع",
        "scope": "in",
        "topic": "جست‌وجوی پیوسته",
        "answer": "تعریف تحدب را برای f و g بنویس و جمع کن؛ نتیجه برای f+g برقرار است. برای max، هر یک از f(λx+(1−λ)y) و g(…) از λmax(f(x),g(x))+(1−λ)max(f(y),g(y)) کمتر یا مساوی است؛ پس بیشینه‌شان نیز همین کران را دارد.",
        "partial": false,
        "questionImages": [
          {
            "src": "assets/crop/e15q4-q-1.jpg",
            "page": 4,
            "file": "midterm (1).pdf"
          }
        ],
        "answerImages": [
          {
            "src": "assets/crop/e15q4-a-1.jpg",
            "page": 4,
            "file": "midterm-sol (2).pdf"
          }
        ],
        "answerPdfs": [
          {
            "name": "midterm-sol (2).pdf",
            "url": "assets/pdf/16.pdf"
          }
        ],
        "answerNote": "برش مستقیم از پاسخنامهٔ اصلی؛ شمارهٔ صفحه برای مراجعه به PDF حفظ شده است."
      },
      {
        "id": "e15q5",
        "number": "تشریحی 3",
        "title": "اجاره طبقات؛ AC و min-conflicts",
        "scope": "in",
        "topic": "CSP",
        "answer": "A,R,L,M دامنه {1,2,3}. قیود A≠R، زوج A,L مجاز وقتی هر دو ۲ یا متفاوت و یکی ۳ باشد؛ M با همه متفاوت و M<L. با AC مقادیر بدون پشتیبان را حذف کن. در انتساب داده‌شده، A و M هم‌طبقه‌اند و M=3>L=2 نیز نقض است؛ متغیرهای درگیر را با کمترین تعداد تعارض و tie-break داده‌شده بررسی کن. جدول نهایی در پاسخنامه است.",
        "partial": true,
        "questionImages": [
          {
            "src": "assets/crop/e15q5-q-1.jpg",
            "page": 5,
            "file": "midterm (1).pdf"
          }
        ],
        "answerImages": [
          {
            "src": "assets/crop/e15q5-a-1.jpg",
            "page": 5,
            "file": "midterm-sol (2).pdf"
          }
        ],
        "answerPdfs": [
          {
            "name": "midterm-sol (2).pdf",
            "url": "assets/pdf/16.pdf"
          }
        ],
        "answerNote": "برش مستقیم از پاسخنامهٔ اصلی؛ شمارهٔ صفحه برای مراجعه به PDF حفظ شده است."
      },
      {
        "id": "e15q6",
        "number": "تشریحی 4",
        "title": "محاسبه ریشه minimax و شاخه‌های هرس",
        "scope": "in",
        "topic": "بازی خصمانه",
        "answer": "درخت را از برگ‌ها با min و max حل کن؛ برای هرس از چپ به راست α و β را انتقال بده و هنگامی که α≥β شد ادامه شاخه را نخوان. در تصویر پاسخنامه، مقدار گره‌ها و یال‌های هرس‌شده مشخص‌اند.",
        "partial": true,
        "questionImages": [
          {
            "src": "assets/crop/e15q6-q-1.jpg",
            "page": 6,
            "file": "midterm (1).pdf"
          }
        ],
        "answerImages": [
          {
            "src": "assets/crop/e15q6-a-1.jpg",
            "page": 6,
            "file": "midterm-sol (2).pdf"
          }
        ],
        "answerPdfs": [
          {
            "name": "midterm-sol (2).pdf",
            "url": "assets/pdf/16.pdf"
          }
        ],
        "answerNote": "برش مستقیم از پاسخنامهٔ اصلی؛ شمارهٔ صفحه برای مراجعه به PDF حفظ شده است."
      }
    ]
  },
  {
    "id": "e12",
    "year": 1400,
    "season": "پاییز",
    "kind": "پایان‌ترم",
    "teacher": "محمدحسین رهبان",
    "source": "final (1).pdf",
    "pdf": "assets/pdf/12.pdf",
    "combined": false,
    "questions": [
      {
        "id": "e12q1",
        "number": "1",
        "title": "استقلال شرطی گراف بیزی",
        "scope": "out",
        "topic": "شبکه بیزی",
        "answer": "برای هر عبارت، مسیرهای G تا متغیر دیگر را بررسی کن. اگر همه مسیرها به‌واسطهٔ گره شرطی non-collider یا collider بدون نوادهٔ مشاهده‌شده بسته باشند استقلال برقرار است. جواب‌های دقیق چهار گزاره در تصویر پاسخنامه است.",
        "partial": true,
        "questionImages": [
          {
            "src": "assets/crop/e12q1-q-1.jpg",
            "page": 2,
            "file": "final (1).pdf"
          }
        ],
        "answerImages": [
          {
            "src": "assets/crop/e12q1-a-1.jpg",
            "page": 2,
            "file": "solution.pdf"
          }
        ],
        "answerPdfs": [
          {
            "name": "solution.pdf",
            "url": "assets/pdf/14.pdf"
          }
        ],
        "answerNote": "برش مستقیم از پاسخنامهٔ اصلی؛ شمارهٔ صفحه برای مراجعه به PDF حفظ شده است."
      },
      {
        "id": "e12q2",
        "number": "2",
        "title": "مدل مارکوف ابتلا به کرونا",
        "scope": "out",
        "topic": "زنجیره مارکوف | شبکه بیزی",
        "answer": "بدون ملاقات P(I→I)=0.9 و P(I→S)=0.1؛ P(S→I)=0.1 و P(S→S)=0.9. زمان انتظار بهبودی 1/0.1=10 روز. با ملاقات مبتلا، احتمال عدم ابتلا از هر دو منبع 0.9×0.25=0.225، پس احتمال ابتلا 0.775 است. برای شبکه چندفردی، وضعیت روز t+1 به وضعیت روز t فرد و افراد ملاقات‌شده وابسته است.",
        "partial": true,
        "questionImages": [
          {
            "src": "assets/crop/e12q2-q-1.jpg",
            "page": 2,
            "file": "final (1).pdf"
          },
          {
            "src": "assets/crop/e12q2-q-2.jpg",
            "page": 3,
            "file": "final (1).pdf"
          }
        ],
        "answerImages": [
          {
            "src": "assets/crop/e12q2-a-1.jpg",
            "page": 2,
            "file": "solution.pdf"
          },
          {
            "src": "assets/crop/e12q2-a-2.jpg",
            "page": 3,
            "file": "solution.pdf"
          },
          {
            "src": "assets/crop/e12q2-a-3.jpg",
            "page": 4,
            "file": "solution.pdf"
          }
        ],
        "answerPdfs": [
          {
            "name": "solution.pdf",
            "url": "assets/pdf/14.pdf"
          }
        ],
        "answerNote": "برش مستقیم از پاسخنامهٔ اصلی؛ شمارهٔ صفحه برای مراجعه به PDF حفظ شده است."
      },
      {
        "id": "e12q3",
        "number": "3",
        "title": "درخت تصمیم و هرس بر اساس validation",
        "scope": "out",
        "topic": "درخت تصمیم",
        "answer": "در دادهٔ آموزش ۴ مثبت و ۲ منفی، H≈0.918. IG برای X1 برابر 0.918−0.5×0−0.5×0.918≈0.459 است؛ برای X2، هر گروه نسبت یکسان ندارد و باید از شمارش واقعی جدول استفاده کرد. ریشه ویژگی با IG بیشتر است. pruning را وقتی خطای validation افزایش نمی‌یابد انجام بده؛ شکل دقیق درخت در پاسخنامه است.",
        "partial": true,
        "questionImages": [
          {
            "src": "assets/crop/e12q3-q-1.jpg",
            "page": 3,
            "file": "final (1).pdf"
          }
        ],
        "answerImages": [
          {
            "src": "assets/crop/e12q3-a-1.jpg",
            "page": 4,
            "file": "q3-q5.pdf"
          },
          {
            "src": "assets/crop/e12q3-a-2.jpg",
            "page": 5,
            "file": "q3-q5.pdf"
          },
          {
            "src": "assets/crop/e12q3-a-3.jpg",
            "page": 6,
            "file": "q3-q5.pdf"
          }
        ],
        "answerPdfs": [
          {
            "name": "q3-q5.pdf",
            "url": "assets/pdf/13.pdf"
          }
        ],
        "answerNote": "برش مستقیم از پاسخنامهٔ اصلی؛ شمارهٔ صفحه برای مراجعه به PDF حفظ شده است."
      },
      {
        "id": "e12q4",
        "number": "4",
        "title": "گرادیان SSE و Logistic Regression",
        "scope": "out",
        "topic": "رگرسیون",
        "answer": "∇SSE=2Xᵀ(Xw−y)+λw (به جز بایاس). خروجی خطی به [0,1] محدود نیست. برای p=σ(Xw)، گرادیان cross-entropy برابر Xᵀ(p−y)+λw (به جز بایاس) است؛ خروجی احتمال و تابع زیان مناسب دسته‌بندی دودویی است.",
        "partial": false,
        "questionImages": [
          {
            "src": "assets/crop/e12q4-q-1.jpg",
            "page": 3,
            "file": "final (1).pdf"
          },
          {
            "src": "assets/crop/e12q4-q-2.jpg",
            "page": 4,
            "file": "final (1).pdf"
          }
        ],
        "answerImages": [
          {
            "src": "assets/img/extra0.jpg",
            "page": null,
            "file": "پاسخ تکمیلی سؤال ۴"
          },
          {
            "src": "assets/img/extra1.jpg",
            "page": null,
            "file": "پاسخ تکمیلی سؤال ۴"
          }
        ],
        "answerPdfs": [
          {
            "name": "solution.pdf",
            "url": "assets/pdf/14.pdf"
          }
        ],
        "answerNote": "برش مستقیم از پاسخنامهٔ اصلی؛ شمارهٔ صفحه برای مراجعه به PDF حفظ شده است."
      },
      {
        "id": "e12q5",
        "number": "5",
        "title": "ابعاد CNN و تعداد پارامترها",
        "scope": "out",
        "topic": "CNN",
        "answer": "برای هر لایه Nout=floor((N+2p−k)/s)+1. حجم flatten باید 8700=25×348 باشد. پارامتر Conv برابر (k²Cin+1)Cout و FC برابر (8700+1)×1000 است؛ Pool پارامتر ندارد. جدول ابعاد اصلاح‌شده و مجموع دقیق در پاسخنامه تکمیلی قرار دارد.",
        "partial": true,
        "questionImages": [
          {
            "src": "assets/crop/e12q5-q-1.jpg",
            "page": 4,
            "file": "final (1).pdf"
          }
        ],
        "answerImages": [
          {
            "src": "assets/crop/e12q5-a-1.jpg",
            "page": 1,
            "file": "q3-q5.pdf"
          },
          {
            "src": "assets/crop/e12q5-a-2.jpg",
            "page": 2,
            "file": "q3-q5.pdf"
          },
          {
            "src": "assets/crop/e12q5-a-3.jpg",
            "page": 3,
            "file": "q3-q5.pdf"
          }
        ],
        "answerPdfs": [
          {
            "name": "q3-q5.pdf",
            "url": "assets/pdf/13.pdf"
          }
        ],
        "answerNote": "برش مستقیم از پاسخنامهٔ اصلی؛ شمارهٔ صفحه برای مراجعه به PDF حفظ شده است."
      },
      {
        "id": "e12q6",
        "number": "6",
        "title": "Q-learning سه حالت",
        "scope": "in",
        "topic": "RL",
        "answer": "با α=0.5 و γ=1: Q(A,→)=5؛ Q(C,←)=2.5؛ Q(B,→)=0.5(−5+2.5)=−1.25؛ در آخر Q(A,→)=0.5×5+0.5×(3+2.5)=5.25. سایر خانه‌ها صفر هستند.",
        "partial": false,
        "questionImages": [
          {
            "src": "assets/crop/e12q6-q-1.jpg",
            "page": 4,
            "file": "final (1).pdf"
          }
        ],
        "answerImages": [
          {
            "src": "assets/crop/e12q6-a-1.jpg",
            "page": 6,
            "file": "solution.pdf"
          }
        ],
        "answerPdfs": [
          {
            "name": "solution.pdf",
            "url": "assets/pdf/14.pdf"
          }
        ],
        "answerNote": "برش مستقیم از پاسخنامهٔ اصلی؛ شمارهٔ صفحه برای مراجعه به PDF حفظ شده است."
      }
    ]
  },
  {
    "id": "e21",
    "year": 1400,
    "season": "بهار",
    "kind": "میان‌ترم",
    "teacher": "محمدحسین رهبان",
    "source": "midterm.pdf",
    "pdf": "assets/pdf/21.pdf",
    "combined": false,
    "questions": [
      {
        "id": "e21q1",
        "number": "1",
        "title": "گزاره‌های IDS، A*، محلی، بازی و بیز",
        "scope": "mixed",
        "topic": "جست‌وجو | CSP | بازی | بیز",
        "answer": "آ تا ز قابل حل‌اند؛ ح خارج است. آ) درست در مدل معمول b>1، عمق O(log_b m) و حافظه DFS برابر O(b log m) است. ب) همیشه نه؛ تساوی و سازگاری مهم‌اند. ج) درست: ترکیب محدب دو کران پایین. د) SA در دمای پایین به hill climbing تصادفی نزدیک می‌شود، نه لزوماً beam. هـ) غلط؛ نرخ زیاد می‌تواند نوسان کند. و) غلط؛ فقط ریشه تضمین می‌شود. ز) غلط؛ strong k لازم است. ح) غلط؛ با یک DAG مناسب می‌توان فقط استقلال‌های خواسته‌شده را القا کرد.",
        "partial": false,
        "questionImages": [
          {
            "src": "assets/crop/e21q1-q-1.jpg",
            "page": 1,
            "file": "midterm.pdf"
          }
        ],
        "answerImages": [
          {
            "src": "assets/crop/e21q1-a-1.jpg",
            "page": 1,
            "file": "midterm-sol (1).pdf"
          },
          {
            "src": "assets/crop/e21q1-a-2.jpg",
            "page": 2,
            "file": "midterm-sol (1).pdf"
          }
        ],
        "answerPdfs": [
          {
            "name": "midterm-sol (1).pdf",
            "url": "assets/pdf/20.pdf"
          }
        ],
        "answerNote": "برش مستقیم از پاسخنامهٔ اصلی؛ شمارهٔ صفحه برای مراجعه به PDF حفظ شده است."
      },
      {
        "id": "e21q2",
        "number": "2",
        "title": "جست‌وجوی سیاهچال با خانه‌های فروریخته",
        "scope": "in",
        "topic": "جست‌وجو",
        "answer": "حالت شامل موقعیت دو فرد و مجموعه خانه‌های فروریخته است. با L=MN، کران O(L²2^L) برای فضای حالت؛ هر دو تا پنج انتخاب دارند، حالت توقف هر دو حذف می‌شود، branching≤24. کران پایین admissible برای زمان، بیشینه فاصلهٔ کوتاه‌ترین مسیر هر فرد تا هدف بدون درنظرگرفتن محدودیت برخورد و فروریختن آینده است.",
        "partial": false,
        "questionImages": [
          {
            "src": "assets/crop/e21q2-q-1.jpg",
            "page": 1,
            "file": "midterm.pdf"
          },
          {
            "src": "assets/crop/e21q2-q-2.jpg",
            "page": 2,
            "file": "midterm.pdf"
          }
        ],
        "answerImages": [
          {
            "src": "assets/crop/e21q2-a-1.jpg",
            "page": 2,
            "file": "midterm-sol (1).pdf"
          }
        ],
        "answerPdfs": [
          {
            "name": "midterm-sol (1).pdf",
            "url": "assets/pdf/20.pdf"
          }
        ],
        "answerNote": "برش مستقیم از پاسخنامهٔ اصلی؛ شمارهٔ صفحه برای مراجعه به PDF حفظ شده است."
      },
      {
        "id": "e21q3",
        "number": "3",
        "title": "حل k-SAT با الگوریتم ژنتیک",
        "scope": "in",
        "topic": "الگوریتم ژنتیک",
        "answer": "هر کروموزوم رشتهٔ بیت به طول تعداد متغیرها است. fitness تعداد clauseهای برقرار، هدف برابر کل clauseهاست. جمعیت اولیه تصادفی، انتخاب ترجیحی بر اساس fitness، crossover نقطه‌ای و mutation وارونه‌کردن بیت. تضمین یافتن جواب در زمان چندجمله‌ای وجود ندارد.",
        "partial": false,
        "questionImages": [
          {
            "src": "assets/crop/e21q3-q-1.jpg",
            "page": 2,
            "file": "midterm.pdf"
          }
        ],
        "answerImages": [
          {
            "src": "assets/crop/e21q3-a-1.jpg",
            "page": 2,
            "file": "midterm-sol (1).pdf"
          },
          {
            "src": "assets/crop/e21q3-a-2.jpg",
            "page": 3,
            "file": "midterm-sol (1).pdf"
          }
        ],
        "answerPdfs": [
          {
            "name": "midterm-sol (1).pdf",
            "url": "assets/pdf/20.pdf"
          }
        ],
        "answerNote": "برش مستقیم از پاسخنامهٔ اصلی؛ شمارهٔ صفحه برای مراجعه به PDF حفظ شده است."
      },
      {
        "id": "e21q4",
        "number": "4",
        "title": "حل CSP درختی و دوردار",
        "scope": "in",
        "topic": "CSP",
        "answer": "درخت را ریشه‌دار کن، از برگ به ریشه سازگاری اعمال کن و از ریشه به برگ مقدار بده؛ O(nd²). در گراف دوردار، cycle cutset به اندازه c را ثابت کن و برای هر d^c انتساب، درخت باقی‌مانده را حل کن؛ O(d^c(n−c)d²). انتخاب cutset دقیق گراف در تصویر پاسخنامه است.",
        "partial": true,
        "questionImages": [
          {
            "src": "assets/crop/e21q4-q-1.jpg",
            "page": 2,
            "file": "midterm.pdf"
          }
        ],
        "answerImages": [
          {
            "src": "assets/crop/e21q4-a-1.jpg",
            "page": 4,
            "file": "midterm-sol (1).pdf"
          }
        ],
        "answerPdfs": [
          {
            "name": "midterm-sol (1).pdf",
            "url": "assets/pdf/20.pdf"
          }
        ],
        "answerNote": "برش مستقیم از پاسخنامهٔ اصلی؛ شمارهٔ صفحه برای مراجعه به PDF حفظ شده است."
      },
      {
        "id": "e21q5",
        "number": "5",
        "title": "هرس در max و expectimax",
        "scope": "in",
        "topic": "بازی خصمانه",
        "answer": "در درخت MAX محض با برگ‌های بی‌کران، هیچ مقدار دیده‌شده‌ای برای هرس کافی نیست؛ در بازه [0,1] رسیدن به 1 کافی است. در chance با مقادیر بی‌کران و احتمال مثبت، فرزند دیده‌نشده امید را تغییر می‌دهد؛ با کران بالا و پایین می‌توان کران امید را محاسبه و با بهترین انتخاب MAX مقایسه کرد. بررسی فرزندان با احتمال زیاد اول، سهم عدم‌قطعیت را سریع کم می‌کند.",
        "partial": false,
        "questionImages": [
          {
            "src": "assets/crop/e21q5-q-1.jpg",
            "page": 3,
            "file": "midterm.pdf"
          }
        ],
        "answerImages": [
          {
            "src": "assets/crop/e21q5-a-1.jpg",
            "page": 4,
            "file": "midterm-sol (1).pdf"
          }
        ],
        "answerPdfs": [
          {
            "name": "midterm-sol (1).pdf",
            "url": "assets/pdf/20.pdf"
          }
        ],
        "answerNote": "برش مستقیم از پاسخنامهٔ اصلی؛ شمارهٔ صفحه برای مراجعه به PDF حفظ شده است."
      },
      {
        "id": "e21q6",
        "number": "6",
        "title": "نمونه‌گیری شبکه بیزی",
        "scope": "out",
        "topic": "شبکه بیزی",
        "answer": "rejection نرخ رد برابر 1−P(A=+a) دارد. در likelihood weighting وزن هر نمونه حاصل‌ضرب احتمال‌های شواهد مشروط به والدهایشان است؛ P(−b|شواهد) نسبت مجموع وزن نمونه‌های −b به مجموع کل وزن‌هاست. Gibbs شواهد را ثابت کرده و از Markov blanket نمونه می‌گیرد. جدول عددی و مقایسه دو پرسمان در پاسخنامه است.",
        "partial": true,
        "questionImages": [
          {
            "src": "assets/crop/e21q6-q-1.jpg",
            "page": 3,
            "file": "midterm.pdf"
          }
        ],
        "answerImages": [
          {
            "src": "assets/crop/e21q6-a-1.jpg",
            "page": 5,
            "file": "midterm-sol (1).pdf"
          }
        ],
        "answerPdfs": [
          {
            "name": "midterm-sol (1).pdf",
            "url": "assets/pdf/20.pdf"
          }
        ],
        "answerNote": "برش مستقیم از پاسخنامهٔ اصلی؛ شمارهٔ صفحه برای مراجعه به PDF حفظ شده است."
      }
    ]
  },
  {
    "id": "e19",
    "year": 1400,
    "season": "بهار",
    "kind": "پایان‌ترم",
    "teacher": "محمدحسین رهبان",
    "source": "final.pdf",
    "pdf": "assets/pdf/19.pdf",
    "combined": false,
    "questions": [
      {
        "id": "e19q1",
        "number": "1",
        "title": "HMM جعبه و گوی",
        "scope": "out",
        "topic": "HMM",
        "answer": "حالت پنهان شماره جعبه و مشاهده رنگ گوی است. الگوریتم Viterbi: δt(j)=P(et|j)maxi δt−1(i)P(j|i)؛ با backpointer مسیر بیشینه را بازیابی کن. مسیر محتمل در پاسخنامه ۳→۱→۳ است.",
        "partial": false,
        "questionImages": [
          {
            "src": "assets/crop/e19q1-q-1.jpg",
            "page": 1,
            "file": "final.pdf"
          }
        ],
        "answerImages": [
          {
            "src": "assets/crop/e19q1-a-1.jpg",
            "page": 1,
            "file": "fianl-sol.pdf"
          }
        ],
        "answerPdfs": [
          {
            "name": "fianl-sol.pdf",
            "url": "assets/pdf/18.pdf"
          }
        ],
        "answerNote": "برش مستقیم از پاسخنامهٔ اصلی؛ شمارهٔ صفحه برای مراجعه به PDF حفظ شده است."
      },
      {
        "id": "e19q2",
        "number": "2",
        "title": "منحنی validation و خطای مدل",
        "scope": "out",
        "topic": "یادگیری ماشین",
        "answer": "اگر دو مجموعه هم‌توزیع باشند، اختلاف زیاد loss می‌تواند از نوسان نمونه کوچک یا مشکل داده ناشی شود؛ نمونه بزرگ‌تر و بررسی نمایندگی مجموعه کمک می‌کند. اگر توزیع متفاوت است، distribution shift را بررسی و دادهٔ آموزش متناسب با توزیع هدف جمع‌آوری کن.",
        "partial": true,
        "questionImages": [
          {
            "src": "assets/crop/e19q2-q-1.jpg",
            "page": 2,
            "file": "final.pdf"
          }
        ],
        "answerImages": [
          {
            "src": "assets/crop/e19q2-a-1.jpg",
            "page": 1,
            "file": "fianl-sol.pdf"
          }
        ],
        "answerPdfs": [
          {
            "name": "fianl-sol.pdf",
            "url": "assets/pdf/18.pdf"
          }
        ],
        "answerNote": "برش مستقیم از پاسخنامهٔ اصلی؛ شمارهٔ صفحه برای مراجعه به PDF حفظ شده است."
      },
      {
        "id": "e19q3",
        "number": "3",
        "title": "آنتروپی و بهره اطلاعات",
        "scope": "out",
        "topic": "درخت تصمیم",
        "answer": "۳ مثبت و ۳ منفی، H=1. برای B=true، دو مثبت و یک منفی؛ برای B=false یک مثبت و دو منفی. H(Y|B)=H(2/3,1/3)≈0.9183؛ IG≈0.0817.",
        "partial": false,
        "questionImages": [
          {
            "src": "assets/crop/e19q3-q-1.jpg",
            "page": 2,
            "file": "final.pdf"
          }
        ],
        "answerImages": [
          {
            "src": "assets/crop/e19q3-a-1.jpg",
            "page": 2,
            "file": "fianl-sol.pdf"
          }
        ],
        "answerPdfs": [
          {
            "name": "fianl-sol.pdf",
            "url": "assets/pdf/18.pdf"
          }
        ],
        "answerNote": "برش مستقیم از پاسخنامهٔ اصلی؛ شمارهٔ صفحه برای مراجعه به PDF حفظ شده است."
      },
      {
        "id": "e19q4",
        "number": "4",
        "title": "تابع هزینه نامتقارن تشخیص بیماری",
        "scope": "out",
        "topic": "شبکه عصبی",
        "answer": "هزینه سخت: cFN Σ(y=1) I(ŷ<0.5)+cFP Σ(y=0) I(ŷ≥0.5)، مشتق تقریباً همه‌جا صفر است. جایگزین مربعی وزن‌دار مشتق 2Σi ci(ŷi−yi)ŷi(1−ŷi)xi دارد، ci بر اساس برچسب تعیین می‌شود.",
        "partial": false,
        "questionImages": [
          {
            "src": "assets/crop/e19q4-q-1.jpg",
            "page": 2,
            "file": "final.pdf"
          }
        ],
        "answerImages": [
          {
            "src": "assets/crop/e19q4-a-1.jpg",
            "page": 2,
            "file": "fianl-sol.pdf"
          }
        ],
        "answerPdfs": [
          {
            "name": "fianl-sol.pdf",
            "url": "assets/pdf/18.pdf"
          }
        ],
        "answerNote": "برش مستقیم از پاسخنامهٔ اصلی؛ شمارهٔ صفحه برای مراجعه به PDF حفظ شده است."
      },
      {
        "id": "e19q5",
        "number": "5",
        "title": "تعداد پارامترهای CNN",
        "scope": "out",
        "topic": "CNN",
        "answer": "الف) (1×1×1+1)×100=200. ب) (10×10×1+1)×50=5050. ج) max-pooling پارامتر قابل یادگیری ندارد. د) (100×100+1)×10=100010.",
        "partial": false,
        "questionImages": [
          {
            "src": "assets/crop/e19q5-q-1.jpg",
            "page": 3,
            "file": "final.pdf"
          }
        ],
        "answerImages": [
          {
            "src": "assets/crop/e19q5-a-1.jpg",
            "page": 2,
            "file": "fianl-sol.pdf"
          }
        ],
        "answerPdfs": [
          {
            "name": "fianl-sol.pdf",
            "url": "assets/pdf/18.pdf"
          }
        ],
        "answerNote": "برش مستقیم از پاسخنامهٔ اصلی؛ شمارهٔ صفحه برای مراجعه به PDF حفظ شده است."
      },
      {
        "id": "e19q6",
        "number": "6",
        "title": "MDP حدس عدد و policy iteration",
        "scope": "in",
        "topic": "MDP",
        "answer": "حالت‌ها ۶ بازه غیرخالی و terminal؛ کنش حدس، پاداش −۱، گذار با احتمال تعداد اعضای باقی‌مانده/اندازه بازه. در سیاست نزولی V1=−1، V2=−1−(m−1)/m و V3 برای m=3 برابر −2 است. بهبود در بازه ۳عضوی حدس ۲ را انتخاب می‌کند؛ ارزش سیاست بهینه −5/3 است، چون احتمال 1/3 یک حدس و 2/3 دو حدس است.",
        "partial": false,
        "questionImages": [
          {
            "src": "assets/crop/e19q6-q-1.jpg",
            "page": 3,
            "file": "final.pdf"
          }
        ],
        "answerImages": [
          {
            "src": "assets/crop/e19q6-a-1.jpg",
            "page": 1,
            "file": "6-ans.pdf"
          },
          {
            "src": "assets/crop/e19q6-a-2.jpg",
            "page": 2,
            "file": "6-ans.pdf"
          },
          {
            "src": "assets/crop/e19q6-a-3.jpg",
            "page": 3,
            "file": "6-ans.pdf"
          },
          {
            "src": "assets/crop/e19q6-a-4.jpg",
            "page": 4,
            "file": "6-ans.pdf"
          }
        ],
        "answerPdfs": [
          {
            "name": "6-ans.pdf",
            "url": "assets/pdf/17.pdf"
          }
        ],
        "answerNote": "برش مستقیم از پاسخنامهٔ اصلی؛ شمارهٔ صفحه برای مراجعه به PDF حفظ شده است. پاسخ دست‌نویس است و کیفیت آن تابع فایل اسکن‌شده است."
      }
    ]
  },
  {
    "id": "e10",
    "year": 1399,
    "season": "پاییز",
    "kind": "میان‌ترم",
    "teacher": "محمدحسین رهبان",
    "source": "midterm (2).pdf",
    "pdf": "assets/pdf/10.pdf",
    "combined": false,
    "questions": [
      {
        "id": "e10q1",
        "number": "1",
        "title": "بزرگ‌ترین مجموعه مستقل گراف",
        "scope": "in",
        "topic": "جست‌وجو | heuristic",
        "answer": "راس‌ها را شماره‌گذاری کن. state=(k,I) با I زیرمجموعه مستقل از k راس اول؛ برای راس بعدی skip با هزینه ۱ یا انتخاب مجاز با هزینه ۰؛ شروع (0,∅)، هدف k=n. کمینه تعداد skip یعنی بیشینه اندازه I. h تعداد راس‌های باقی‌مانده که با I تعارض دارند، کران پایین سازگار است؛ هر skip حداکثر یک مورد اجباری را کم می‌کند.",
        "partial": false,
        "questionImages": [
          {
            "src": "assets/crop/e10q1-q-1.jpg",
            "page": 1,
            "file": "midterm (2).pdf"
          }
        ],
        "answerImages": [
          {
            "src": "assets/crop/e10q1-a-1.jpg",
            "page": 1,
            "file": "midterm-sol (3).pdf"
          }
        ],
        "answerPdfs": [
          {
            "name": "midterm-sol (3).pdf",
            "url": "assets/pdf/11.pdf"
          }
        ],
        "answerNote": "برش مستقیم از پاسخنامهٔ اصلی؛ شمارهٔ صفحه برای مراجعه به PDF حفظ شده است."
      },
      {
        "id": "e10q2",
        "number": "2",
        "title": "مرتب‌کردن کلمات با Local Search",
        "scope": "in",
        "topic": "جست‌وجوی محلی",
        "answer": "اگر کلمات متمایز باشند n! حالت داریم (در صورت تکرار، تقسیم بر فاکتوریل تکرارها). همسایه با تعویض جای دو کلمه؛ fitness ابزار معناداری. Hill climbing ممکن است در قله محلی یا plateau گیر کند؛ random restart و simulated annealing شانس فرار می‌دهند.",
        "partial": true,
        "questionImages": [
          {
            "src": "assets/crop/e10q2-q-1.jpg",
            "page": 1,
            "file": "midterm (2).pdf"
          },
          {
            "src": "assets/crop/e10q2-q-2.jpg",
            "page": 2,
            "file": "midterm (2).pdf"
          }
        ],
        "answerImages": [
          {
            "src": "assets/crop/e10q2-a-1.jpg",
            "page": 1,
            "file": "midterm-sol (3).pdf"
          }
        ],
        "answerPdfs": [
          {
            "name": "midterm-sol (3).pdf",
            "url": "assets/pdf/11.pdf"
          }
        ],
        "answerNote": "برش مستقیم از پاسخنامهٔ اصلی؛ شمارهٔ صفحه برای مراجعه به PDF حفظ شده است."
      },
      {
        "id": "e10q3",
        "number": "3",
        "title": "تشخیص نرخ یادگیری و عدم تحدب",
        "scope": "in",
        "topic": "جست‌وجوی پیوسته",
        "answer": "از x_new=x−αf′(x): برای شروع صفر α=(0−1.2)/(−24)=0.05؛ برای شروع ۴ α=(4−2.5)/24=0.0625. مشتق تابع محدب یک‌بعدی باید نامنزولی باشد؛ در x=2.5 مشتق −1.5 ولی در 2.59 مشتق −1.53 است، پس تابع محدب نیست.",
        "partial": false,
        "questionImages": [
          {
            "src": "assets/crop/e10q3-q-1.jpg",
            "page": 2,
            "file": "midterm (2).pdf"
          }
        ],
        "answerImages": [
          {
            "src": "assets/crop/e10q3-a-1.jpg",
            "page": 1,
            "file": "midterm-sol (3).pdf"
          },
          {
            "src": "assets/crop/e10q3-a-2.jpg",
            "page": 2,
            "file": "midterm-sol (3).pdf"
          }
        ],
        "answerPdfs": [
          {
            "name": "midterm-sol (3).pdf",
            "url": "assets/pdf/11.pdf"
          }
        ],
        "answerNote": "برش مستقیم از پاسخنامهٔ اصلی؛ شمارهٔ صفحه برای مراجعه به PDF حفظ شده است."
      },
      {
        "id": "e10q4",
        "number": "4",
        "title": "Strong n-consistency و Arc consistency",
        "scope": "in",
        "topic": "CSP",
        "answer": "الف) بله؛ از انتساب خالی شروع کن و با strong k در هر گام متغیر بعدی را بدون نقض قید اضافه کن، تا n متغیر. ب) قید B>2C برای C=3 فقط B=7 پشتیبان دارد. با A<B و A>B−C، C=0 هیچ جواب مشترکی ندارد اما در AC دوتایی ممکن است بماند؛ دامنه‌ها را قید به قید revise کن تا نقطه ثابت. محاسبهٔ دقیق دامنه‌ها در تصویر پاسخنامه است.",
        "partial": true,
        "questionImages": [
          {
            "src": "assets/crop/e10q4-q-1.jpg",
            "page": 2,
            "file": "midterm (2).pdf"
          }
        ],
        "answerImages": [
          {
            "src": "assets/crop/e10q4-a-1.jpg",
            "page": 2,
            "file": "midterm-sol (3).pdf"
          }
        ],
        "answerPdfs": [
          {
            "name": "midterm-sol (3).pdf",
            "url": "assets/pdf/11.pdf"
          }
        ],
        "answerNote": "برش مستقیم از پاسخنامهٔ اصلی؛ شمارهٔ صفحه برای مراجعه به PDF حفظ شده است."
      },
      {
        "id": "e10q5",
        "number": "5",
        "title": "بازی تقسیم شکلات",
        "scope": "in",
        "topic": "بازی خصمانه",
        "answer": "این بازی لزوماً zero-sum نیست؛ برای هر بازیکن تابع ترجیح خودش را بساز: پیروزی یا تساوی بر باخت مقدم است، در پیروزی شکلات حریف بیشتر و در باخت شکلات خود بیشتر مطلوب است. از برگ به ریشه در هر گره زوجی را انتخاب کن که مطلوبیت بازیکن نوبت را بیشینه کند؛ زوج را بدون تغییر منتقل کن. درخت تکمیل‌شده در پاسخنامه است.",
        "partial": true,
        "questionImages": [
          {
            "src": "assets/crop/e10q5-q-1.jpg",
            "page": 2,
            "file": "midterm (2).pdf"
          },
          {
            "src": "assets/crop/e10q5-q-2.jpg",
            "page": 3,
            "file": "midterm (2).pdf"
          }
        ],
        "answerImages": [
          {
            "src": "assets/crop/e10q5-a-1.jpg",
            "page": 2,
            "file": "midterm-sol (3).pdf"
          },
          {
            "src": "assets/crop/e10q5-a-2.jpg",
            "page": 3,
            "file": "midterm-sol (3).pdf"
          }
        ],
        "answerPdfs": [
          {
            "name": "midterm-sol (3).pdf",
            "url": "assets/pdf/11.pdf"
          }
        ],
        "answerNote": "برش مستقیم از پاسخنامهٔ اصلی؛ شمارهٔ صفحه برای مراجعه به PDF حفظ شده است."
      }
    ]
  },
  {
    "id": "e6",
    "year": 1399,
    "season": "پاییز",
    "kind": "پایان‌ترم",
    "teacher": "محمدحسین رهبان",
    "source": "final (2).pdf",
    "pdf": "assets/pdf/6.pdf",
    "combined": false,
    "questions": [
      {
        "id": "e6q1",
        "number": "1",
        "title": "سؤالات کوتاه بیز، HMM، درخت تصمیم، MDP و RL",
        "scope": "mixed",
        "topic": "MDP | RL | احتمال",
        "answer": "فقط e و f قابل حل‌اند؛ a تا d خارج‌اند. e) در افق نامتناهی با γ≥1، پاداش تجمعی ممکن است نامتناهی شود؛ با γ<1 و پاداش کراندار Bellman contraction است. f) اکتشاف ناکافی، نرخ یادگیری نامناسب یا توقف زودرس می‌تواند به سیاست زیر‌بهینه منجر شود. a) نه؛ گراف فقط استقلال‌های تضمین‌شده را می‌دهد. b) Markov blanket شامل B,C است و باید استقلال‌های داده‌شده بررسی شوند. c) نه، اگر چند حالت پنهان emission یکسان داشته باشند ممکن است مشاهدات خاصیت مارکوف نداشته باشند. d) pruning یا regularization و validation.",
        "partial": true,
        "questionImages": [
          {
            "src": "assets/crop/e6q1-q-1.jpg",
            "page": 1,
            "file": "final (2).pdf"
          }
        ],
        "answerImages": [
          {
            "src": "assets/crop/e6q1-a-1.jpg",
            "page": 1,
            "file": "q1.pdf"
          },
          {
            "src": "assets/crop/e6q1-a-2.jpg",
            "page": 2,
            "file": "q1.pdf"
          }
        ],
        "answerPdfs": [
          {
            "name": "q1.pdf",
            "url": "assets/pdf/7.pdf"
          }
        ],
        "answerNote": "برش مستقیم از پاسخنامهٔ اصلی؛ شمارهٔ صفحه برای مراجعه به PDF حفظ شده است. پاسخ دست‌نویس است و کیفیت آن تابع فایل اسکن‌شده است."
      },
      {
        "id": "e6q2",
        "number": "2",
        "title": "D-separation و variable elimination",
        "scope": "out",
        "topic": "شبکه بیزی",
        "answer": "برای استقلال F به شرط I و A از J، هر مسیر را با قانون collider بررسی کن. برای حذف B,E,I ابتدا متغیری را حذف کن که union دامنه فاکتورهای درگیر کوچک‌تر باشد؛ فاکتورهایش را ضرب و روی متغیر جمع بزن. ترتیب و مجموعه دقیق در تصویر دست‌نویس است.",
        "partial": true,
        "questionImages": [
          {
            "src": "assets/crop/e6q2-q-1.jpg",
            "page": 1,
            "file": "final (2).pdf"
          },
          {
            "src": "assets/crop/e6q2-q-2.jpg",
            "page": 2,
            "file": "final (2).pdf"
          }
        ],
        "answerImages": [
          {
            "src": "assets/crop/e6q2-a-1.jpg",
            "page": 1,
            "file": "q2,3.pdf"
          },
          {
            "src": "assets/crop/e6q2-a-2.jpg",
            "page": 2,
            "file": "q2,3.pdf"
          }
        ],
        "answerPdfs": [
          {
            "name": "q2,3.pdf",
            "url": "assets/pdf/8.pdf"
          }
        ],
        "answerNote": "برش مستقیم از پاسخنامهٔ اصلی؛ شمارهٔ صفحه برای مراجعه به PDF حفظ شده است. پاسخ دست‌نویس است و کیفیت آن تابع فایل اسکن‌شده است."
      },
      {
        "id": "e6q3",
        "number": "3",
        "title": "زنجیره مارکوف حلقوی",
        "scope": "out",
        "topic": "زنجیره مارکوف",
        "answer": "از ۰ تا ۲ در دو گام فقط +1,+1 ممکن است؛ 0.5²=0.25. از حالت ۱ تا ۲ در دو گام، مسیر stay,+1 یا +1,stay ممکن است؛ 2×0.2×0.5=0.2. گذشته به شرط حالت فعلی مستقل است.",
        "partial": false,
        "questionImages": [
          {
            "src": "assets/crop/e6q3-q-1.jpg",
            "page": 2,
            "file": "final (2).pdf"
          }
        ],
        "answerImages": [
          {
            "src": "assets/crop/e6q3-a-1.jpg",
            "page": 3,
            "file": "q2,3.pdf"
          }
        ],
        "answerPdfs": [
          {
            "name": "q2,3.pdf",
            "url": "assets/pdf/8.pdf"
          }
        ],
        "answerNote": "برش مستقیم از پاسخنامهٔ اصلی؛ شمارهٔ صفحه برای مراجعه به PDF حفظ شده است. پاسخ دست‌نویس است و کیفیت آن تابع فایل اسکن‌شده است."
      },
      {
        "id": "e6q4",
        "number": "4",
        "title": "به‌روزرسانی شبکه MLP",
        "scope": "out",
        "topic": "شبکه عصبی",
        "answer": "در هر نمونه، پیش‌رو با sigmoid(z) و وزن اولیه صفر، سپس δ خروجی=(ŷ−y)σ′(z) برای زیان مربعی و δ پنهان=σ′(z)Σwδ؛ وزن با −ηδx تغییر می‌کند. برای batch گرادیان هر دو نمونه در نقطهٔ شروع جمع می‌شود. به علت مشخص‌نبودن جزئیات نرخ/زیان در متن، جواب عددی را با قرارداد پاسخنامهٔ دست‌نویس بررسی کن.",
        "partial": true,
        "questionImages": [
          {
            "src": "assets/crop/e6q4-q-1.jpg",
            "page": 2,
            "file": "final (2).pdf"
          }
        ],
        "answerImages": [
          {
            "src": "assets/crop/e6q4-a-1.jpg",
            "page": 1,
            "file": "q4,5.pdf"
          },
          {
            "src": "assets/crop/e6q4-a-2.jpg",
            "page": 2,
            "file": "q4,5.pdf"
          }
        ],
        "answerPdfs": [
          {
            "name": "q4,5.pdf",
            "url": "assets/pdf/9.pdf"
          }
        ],
        "answerNote": "برش مستقیم از پاسخنامهٔ اصلی؛ شمارهٔ صفحه برای مراجعه به PDF حفظ شده است. پاسخ دست‌نویس است و کیفیت آن تابع فایل اسکن‌شده است."
      },
      {
        "id": "e6q5",
        "number": "5",
        "title": "MDP سه‌حالته و Q-learning",
        "scope": "in",
        "topic": "MDP | RL",
        "answer": "الف) V0=−1+0.9V1، V1=1+0.9V2، V2=0.9V0. حل: V0=−0.1/0.271≈−0.369، V2≈−0.332، V1≈0.701. ب) Q(s,a)=0.9(V0+V1+V2)/3=0، پس در 0 و2 کنش a بهتر و در1 کنش b بهتر است. ج) Q اولیه صفر: Q(0,a)=0.1، Q(2,a)=−0.1، Q(1,b)=0.1 (max در 2 صفر)، Q(2,b)=0.009. باقی صفر.",
        "partial": false,
        "questionImages": [
          {
            "src": "assets/crop/e6q5-q-1.jpg",
            "page": 2,
            "file": "final (2).pdf"
          }
        ],
        "answerImages": [
          {
            "src": "assets/crop/e6q5-a-1.jpg",
            "page": 3,
            "file": "q4,5.pdf"
          },
          {
            "src": "assets/crop/e6q5-a-2.jpg",
            "page": 4,
            "file": "q4,5.pdf"
          },
          {
            "src": "assets/crop/e6q5-a-3.jpg",
            "page": 5,
            "file": "q4,5.pdf"
          },
          {
            "src": "assets/crop/e6q5-a-4.jpg",
            "page": 6,
            "file": "q4,5.pdf"
          },
          {
            "src": "assets/crop/e6q5-a-5.jpg",
            "page": 7,
            "file": "q4,5.pdf"
          }
        ],
        "answerPdfs": [
          {
            "name": "q4,5.pdf",
            "url": "assets/pdf/9.pdf"
          }
        ],
        "answerNote": "برش مستقیم از پاسخنامهٔ اصلی؛ شمارهٔ صفحه برای مراجعه به PDF حفظ شده است. پاسخ دست‌نویس است و کیفیت آن تابع فایل اسکن‌شده است."
      }
    ]
  }
];
