const locationData = [
    {
        slug:"delhi",
        name:"Delhi's PureHealth Clinic",
        address: "Block 7, Ajmal Khan Road,Near Karol Bagh Metro Station,Karol Bagh, New Delhi – 110005",
        image:"/hospital1.png",
       departments: [
  { name: "Cardiology", image: "/images/delhi-one.png" },
  { name: "Neurology", image: "/images/delhi-two.jpg" },
  { name: "Orthopedics", image: "/images/Orthopedics.jpg" },
  { name: "Pediatrics", image: "/images/Pediatrics.png" }
         ],
        description: "Our delhi center offers specialized treatment across major disciplines with advanced diagnostic services.",
        about:"Our Delhi center at PureHealth Clinic is a state-of-the-art healthcare facility equipped with modern diagnostic tools and expert medical professionals. Located in the heart of the capital, the center offers seamless access to world-class treatment in various specialties including cardiology, neurology, orthopedics, pediatrics, and more.We focus on personalized care, shorter waiting times, and a patient-first approach. With a highly trained staff and advanced equipment, we are committed to ensuring every patient receives the highest quality medical care.Emergency care, regular checkups, lab diagnostics, and consultation with top doctors – all under one roof. Experience holistic wellness with compassion, precision, and professionalism at PureHealth Delhi.",
        contact:{
            phone: "+91-11-23456789",
            email:"delhi@purehealth.com"
        },

        openingHours: {
    weekdays: "⏰ 9:00 AM – 1:00 PM (Morning OPD) ⏰ 4:00 PM – 7:00 PM (Evening OPD)",
    saturday: "⏰ 9:00 AM – 5:00 PM",
    sunday: "Closed"
  },
   testimonials: [
    {
      name: "Amit Sharma, 23, Student",
      text: "Excellent care, staff was polite and the environment was clean.",
      image: "/images/facilities/patient2.jpg",
       rating: 4
    },
    {
      name: "Neha Verma, 35, Housewife",
      text: "Specialists here treated my child wonderfully.",
      image: "/images/facilities/patient1.jpg",
      rating: 4.5
    },
    {
      name: "Dr. Sameer Khatri, 39, Dentist",
      text: "From the moment I entered, I felt reassured. The staff are kind, and the facilities are top-notch.",
      image: "/images/facilities/patient3.jpg",
      rating: 5
    },
    {
      name: "Aditya Mehra, 30, Software Engineer",
      text: "I was impressed with the cleanliness and professionalism throughout my visit. Highly recommended!",
      image: "/images/facilities/patient4.jpg",
      rating: 5
    }
  ],
  facilityImages: [
      "/images/facilities/delhi1.jpg",
      "/images/facilities/delhi2.jpg",
      "/images/facilities/delhi3.jpg",
      "/images/facilities/delhi4.jpg",
    ],
    },
    {
    slug: "mumbai",
    name: "Mumbai's PureHealth Clinic",
    address: "Plot No. 31, Opp. Apna Bazar,S.V. Road, Andheri West,Mumbai, Maharashtra – 400058",
    image: "/images/mumbai-hospital.jpg",
    departments: [{name: "Oncology" , image:"/images/Oncology.png"},
       {name: "Dermatology" , image:"/images/Dermatology.png"},
        {name: "Pulmonology", image:"/images/Pulmonology.png"},
         {name: "ENT", image:"/images/throat.jpg"}],
    description: "Our Mumbai center delivers expert care across multiple specialties with cutting-edge technology and compassionate service.",
    about:"PureHealth Clinic’s Mumbai center is a beacon of excellence in healthcare, offering advanced treatment across a wide range of specialties including dermatology, oncology, ENT, pulmonology, and internal medicine. Strategically located in Andheri West, the center combines modern infrastructure with skilled professionals to ensure efficient and accurate care. We emphasize comfort, quick diagnosis, and a patient-centric approach to healing. Whether it’s routine health checkups, specialized consultations, diagnostic services, or minor procedures – everything is available under one roof. Experience trusted medical care with precision, empathy, and integrity at PureHealth Mumbai.",
    contact: {
      phone: "+91-22-98765432",
      email: "mumbai@purehealth.com"
    },
    openingHours:{
      weekdays: "🕒 9:30 AM – 1:30 PM 🕒 5:00 PM – 8:00 PM",
      saturday:"🕒 10:00 AM to 4:30 PM",
      sunday:"Emergency Only"
    },
    testimonials: [
      {
        name: "Manish Kapoor, 26, Content Creator",
        text: "Excellent dermatology services. I’ve seen real improvement in my skin condition.",
        image: "/images/facilities/mumbai-patient1.jpg",
        rating: 5
      },
      {
        name: "Arun Joshi, 48, Hotel Manager",
        text: "This is the hospital I trust for my entire family’s health. Their diagnostics are fast and reliable",
        image: "/images/facilities/mumbai-patient2.jpg",
        rating: 4.5
      },
      {
        name: "Angela D’Souza, 45, HR Consultant",
        text: "Hospitality and hygiene are the best I’ve seen. I felt safe and respected.",
        image: "/images/facilities/mumbai-patient3.jpg",
        rating: 4
      },
      {
        name: "Simran Kapoor, 38, Legal Advisor",
        text: "I’d recommend PureHealthClinic to anyone. Their care is compassionate and world-class.",
        image: "/images/facilities/mumbai-patient4.jpg",
        rating: 5
      }
    ],
    facilityImages:[
      "/images/facilities/mumbai1.jpg",
      "/images/Echocardiography-Suite.png",
      "/images/doctor.png",
      "/images/well.jpg"
    ]
  },

   {
    slug: "banglore",
    name: "Bangalore's PureHealth Clinic",
    address: "45, Magrath Rd, Ashok Nagar,Mahatma Gandhi Road (MG Road) area,Bengaluru, Karnataka - 560025",
    image: "/images/bangalore-hospital.jpg",
    departments: [
      {name :"Gastroenterology",image:"/images/Gastroenterology.jpg"}, 
      {name: "Psychology", image:"/images/lady.jpg"}, 
      {name : "Nephrology",image:"/images/Nephrology.jpg"}, 
      {name: "Hepatology", image:"/images/patient.png"}
    ],
    description: "The Bangalore's PureHealth Clinic brings together expert doctors and modern facilities to provide holistic, patient-centered healthcare.",
    about: "Bangalore's PureHealth Clinic center is committed to delivering exceptional medical care through a combination of clinical excellence, cutting-edge technology, and personalized attention. Located in the heart of Indiranagar, the center offers a wide range of specialties including dermatology, ENT, ophthalmology, internal medicine, and nutrition care. Our Bangalore facility is designed for comfort, efficiency, and accuracy in diagnosis and treatment. Whether you're visiting for a routine check-up or specialized consultation, you’ll receive care that is both expert-driven and compassionate. PureHealth Bangalore stands as a trusted destination for families seeking reliable and ethical healthcare.",
    contact: {
      phone: "+91-80-24681012",
      email: "bangalore@purehealth.com"
    },
    openingHours:{
      weekdays: "🕒 9:00 AM – 1:00 PM (Morning OPD) and 🕒 4:00 PM – 7:00 PM (Evening OPD)",
      saturday: "🕒 9:00 AM – 3:00 PM ",
      sunday:"Limited hours 10:00 AM – 12:00 PM and Emergency Only"
    },
    testimonials: [
 {
        name: "Ritika Shetty, 42, Teacher",
        text: "The doctors at PureHealthClinic are incredibly attentive and knowledgeable. My surgery and recovery went smoothly.",
        image: "/images/facilities/bang-patient1.jpg",
        rating: 5
      },
       {
        name: "James Liu, 44, Pilot",
        text: "I travel frequently and needed a routine check-up. PureHealthClinic was efficient and thorough.",
        image: "/images/facilities/bang-patient2.jpg",
        rating: 4.5
      },
       {
  name: "Rajeshwari Menon, 60, Retired Bank Officer",
  text: "I went to PureHealth for nephrology consultation regarding my early-stage kidney disease. The doctors were detailed and caring.",
  image: "/images/facilities/bang-patient3.jpg",
  rating: 4.7
},
{
  name: "Meena Iyer, 46, Homemaker",
  text: "My teenage son was having trouble coping with stress. The psychology team was incredibly supportive and professional.",
  image: "/images/facilities/bang-patient4.jpg",
  rating: 4.9
}
    ],
    facilityImages:[
      "/images/facilities/mumbai1.jpg",
      "/images/consultation.png",
      "/images/facilities/delhi4.jpg",
      "/images/lab.jpg"
    ]
  },
  {
    slug: "kolkata",
    name: "Kolkata's PureHealth Clinic",
    address: "60, Eastern Metropolitan Bypass,Near Ruby General Hospital,Kasba, Kolkata, West Bengal – 700107",
    image: "/images/kolkata-hospital.jpg",
    departments: [
      {name: " Reconstructive & Cosmetic Surgery", image:"/images/plastic.jpg" },
      {name:"Cardiology",image:"/images/cardiology.jpg"}, 
      {name:"Ophthalmology",image:"/images/eye-drop.png" },
      {name: "Nutrition & Dietetics", image:"/images/Nutritionist.jpg"}
    ],
    description: "The Kolkata's PureHealth Clinic delivers exceptional care with highly trained staff and modern infrastructure.",
    about:"PureHealth Clinic’s Kolkata center delivers high-quality healthcare with a focus on compassionate care and clinical expertise. Strategically located in the heart of Park Street, the clinic provides a wide range of services across specialties like Cardiology, Nutrition & Dietetics, Ophthalmology,Reconstructive & Cosmetic Surgery and general medicine. Equipped with modern diagnostic tools and supported by experienced medical professionals, our Kolkata facility ensures prompt attention, patient-friendly consultations, and evidence-based treatment. Whether it's a routine checkup or complex condition, PureHealth Kolkata is committed to your well-being with precision, trust, and care.",
    contact: {
      phone: "+91-33-99887766",
      email: "kolkata@purehealth.com"
    }, 
    openingHours:{
       weekdays: "⏰ 10:00 AM – 1:00 PM (Morning OPD) ⏰ 5:00 PM – 7:30 PM (Evening OPD)",
       saturday: "⏰ 10:00 AM – 1:00 PM (Only Morning OPD)",
       sunday:"Emergency-Only"
    },
    testimonials:[
      {
  name: "Arunava Sen, 61, Retired Engineer",
  text: "The cardiology department at PureHealth Kolkata helped me manage my heart condition with clarity and compassion. The doctors explained everything in detail and the support staff were excellent.",
  image: "/images/facilities/kol-patient1.jpg",
  rating: 4.8
},
{
  name: "Rina Das, 43, School Principal",
  text: "I visited the ophthalmology department for my chronic dry eyes. The diagnosis was quick and treatment effective. I felt heard and cared for throughout the process.",
  image: "/images/facilities/kol-patient2.jpg",
  rating: 4.7
},
{
  name: "Sudipta Ghosh, 36, Businessman ",
  text: "I underwent facial reconstructive surgery after an accident, and PureHealth's cosmetic surgery team did a phenomenal job. The care, skill, and follow-up were beyond my expectations.",
  image: "/images/facilities/kol-patient4.jpg",
  rating: 4.9
}, 
{
  name: "Madhumita Roy, 29, Graphic Designer",
  text: "Struggling with type 2 diabetes, I turned to the Nutrition & Dietetics team at PureHealth. Their guidance helped me control my sugar levels and make realistic, healthy lifestyle changes.",
  image: "/images/facilities/kol-patient3.jpg",
  rating: 5
}
    ],
    facilityImages: [
        "/images/facilities/reception.jpg",
      "/images/eye1.png",
      "/images/facilities/garden.jpg",
      "/images/cardiac-room.jpg"
    ]
  },
  
];
export default locationData;