// services/geminiService.ts

export async function getTrafficAdvice(prompt: string): Promise<string> {
  const input = prompt.toLowerCase();

  // Karachi & Sindh specific knowledge base
  const knowledgeBase: Record<string, string> = {
    "hi": "Hello! I am Sarak Dost, your Karachi Traffic Assistant. How can I help you today?",
    "hello": "Hi there! I can help you with Karachi traffic rules, fines, and license information. What do you want to know?",
    
    // Fines & Penalties (Karachi/Sindh Specific)
    "fine": "In Karachi, traffic fines vary: \n- Signal Violation: Rs. 500\n- One-Way Violation: Rs. 1000\n- No Helmet: Rs. 600\n- Using Mobile while driving: Rs. 500\n- Tinted Windows: Heavy fine and removal of film on spot.",
    "penalty": "Penalties in Sindh are governed by the Motor Vehicle Ordinance. Serious violations like reckless driving can lead to vehicle impounding at the nearest police station (Chauki).",
    "one way": "One-way violation is strictly monitored in areas like Shara-e-Faisal and Clifton. The fine is Rs. 1000, and it is highly dangerous.",
    "helmet": "As per Sindh Traffic Police, both the rider and the pillion passenger must wear helmets. The fine for violation is Rs. 600.",
    
    // E-Challan Karachi
    "challan": "You can check your E-Challan status online on the 'Sindh Traffic Police' official website or the 'SINDH POLICE' mobile app. You can pay it via ATM, EasyPaisa, or JazzCash.",
    "check": "To check your challan, you usually need your vehicle registration number or your CNIC.",
    
    // License Info
    "license": "In Karachi, you can visit Driving License Branches in Clifton, Nazimabad, or Korangi. You need your original CNIC and a medical fitness form to apply for a Learner's permit first.",
    "renewal": "For license renewal in Karachi, visit any DLS (Driving License Sindh) center with your expired license and CNIC.",
    
    // Safety & Areas
    "speed": "Speed limits in Karachi vary: Shara-e-Faisal is usually 60km/h for cars. Always look for speed limit boards to avoid camera-based E-Challans.",
    "parking": "Avoid parking in 'No Parking' zones, especially in Saddar, Tariq Road, and II Chundrigar Road, to prevent your car from being lifted by the Traffic TOZ (Towing Service).",
    "seatbelt": "Wearing a seatbelt is mandatory for the driver and front passenger on all major roads like Lyari Expressway and Karsaz.",
    "documents": "Always carry these 4 documents in Karachi: \n1. Driving License\n2. Vehicle Registration Book/Card\n3. Tax Receipt\n4. Insurance papers.",

    // Emergency
    "emergency": "For traffic-related emergencies in Karachi, you can dial the Traffic Police Helpline '1915' or Sindh Police '15'.",
    "help": "I can tell you about: \n1. Fine amounts\n2. E-Challan checking\n3. License branch locations\n4. Road safety tips."
  };

  // Improved matching logic
  let response = "";

  // Finding the best match
  for (const key in knowledgeBase) {
    if (input.includes(key)) {
      response = knowledgeBase[key];
      break; 
    }
  }

  // Default response if no keyword matches
  if (!response) {
    response = "I'm not sure about that specific query. Please ask about Karachi traffic fines, E-Challans, license procedures, or road safety rules.";
  }

  // Adding a small delay for realistic feel
  return new Promise((resolve) => {
    setTimeout(() => resolve(response), 600);
  });
}