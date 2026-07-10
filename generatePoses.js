
const fs = require("fs");

const categories = [
  "Men Dark Aesthetic", "Men Classy Minimal", "Men Casual Lifestyle", "Men Style and Shirt Looks",
  "Women Classic Pinup", "Women Sitting Poses", "Women Model Standing", "Women Selfie Poses",
  "Couples Poses", "Group Poses", "Gym and Fitness", "Outdoor and Urban", "Seated and Accessibility",
  "Trending This Week", "Pose of the Day", "Made For You"
];

const posesData = {
  "Men Dark Aesthetic": [
    "Wall Lean", "Hand on Wall", "Look Away", "Adjusting Shades", "Walking",
    "Hand in Pocket", "Thinking", "Arms Crossed", "Look Down", "Back Turn"
  ],
  "Men Classy Minimal": [
    "Leaning", "Walking Classy", "Sitting on Stairs", "Arms Crossed Classy", "Hands in Pockets",
    "Looking Down Soft", "Adjusting Sunglasses", "One Foot on Step", "Back Leaning on Wall", "Sitting on Ledge"
  ],
  "Men Casual Lifestyle": [
    "Reference Sit", "Casual Wall Lean", "Confident Stance", "Looking Back", "Relaxed Crossed Arms",
    "Collar Adjustment", "Stylish Thought", "Direct Stare", "Railing Lean", "Mid Stride Walk", "Doorway Lean", "Gentle Stand"
  ],
  "Men Style and Shirt Looks": [
    "Hot Look — Unbuttoned Confident Stand", "Stunning Look — Tucked Shirt Arms Crossed",
    "Playful Flirty — Hand to Chin Casual", "Professional — One Hand in Pocket Formal Stand",
    "Laid Back Sharp — Sitting Hands Clasped", "Cozy Relaxed — Hand Behind Head Easy Stand"
  ],
  "Women Classic Pinup": [
    "Hands on Hips Power Stand", "One Leg Kick Out", "Hip Shift Dramatic", "Arms Raised Above Head",
    "Waist Hold Stand", "One Hand on Hip One Arm Out", "Crossed Ankles Stand", "Tiptoe Stand",
    "Shoulders Back Chest Open", "Head Tilt Hands on Waist", "Forward Lean Hands on Knees",
    "Backward Arch Stand", "Side Body Tilt Left", "Side Body Tilt Right", "Deep Forward Bend",
    "Knee Raise Front", "Leg Kick Behind", "Side Leg Lift", "Bent Knee Balance", "Toe Point Leg Raise",
    "Legs Stretched Out Sit", "Legs Tucked to Side Sit", "Cross Legged Floor Sit", "Side Elbow Prop Floor",
    "Knees to Chest Floor Sit", "One Knee Up Floor Sit", "Both Knees Bent Floor Lean Back",
    "Lying on Stomach Chin on Hands", "Lying on Back Arms Above Head", "Lying on Side Elbow Prop",
    "Lying on Side Full Stretch", "Lying on Back One Knee Up", "Mid Jump Legs Bent", "Spin Arms Out",
    "Dramatic Kick", "Walking Stride Caught", "Running Lean Forward", "Jump Both Legs Out",
    "Twirl Arms Wide", "Landing Pose Bent Knees"
  ],
  "Women Sitting Poses": [
    "Straight Sit Hands in Lap", "Sideways Sit Hand in Hair", "Upright Sit Hand Through Hair Head Up",
    "Arms Crossed Confident Chair Sit", "Legs Together Angled Side Sit", "Hands Clasped Formal Sit",
    "One Leg Crossed Over Sit", "One Foot on Chair Rung Lean Forward", "Stool Sit Hand in Hair Lean Back",
    "Stool Sit Arms Crossed Direct Gaze", "Sideways Stool Sit Over Shoulder Look", "Stool Sit One Foot on Rung One Hanging",
    "Floor Sit Legs Stretched Lean Back on Hands", "Floor Sit Knees Bent One Hand in Hair",
    "Floor Sit Arms Crossed Legs Forward", "Floor Sit Legs to Side Hair Forward"
  ],
  "Women Model Standing": [
    "Power Stand Feet Wide Hands on Hips", "Hip Shift One Hand on Hip", "Hands Out Palms Up Expressive",
    "Over Shoulder Look Back Turn", "One Arm Raised Full Above Head", "Knee Up Balance on One Leg",
    "Casual Mid Stride Walk", "Hand to Face Thoughtful", "Arm Raise with Head Tilt Opposite",
    "Forward Lean Hands on Thighs", "Subtle Back Arch Chest Lifted", "Full Side Profile Stand"
  ],
  "Women Selfie Poses": [
    "Straight On Mirror Selfie", "Hip Pop Mirror Selfie", "Full Outfit Check Low Phone Mirror",
    "Head Tilt Soft Mirror Selfie", "Looking Away Editorial Mirror Selfie", "Over Shoulder Back Mirror Selfie",
    "Sitting Floor Mirror Selfie", "High Angle Above Head Selfie", "Low Angle Below Chin Selfie",
    "Side Three Quarter Angle Selfie", "Close Up Face Selfie", "Full Body Standing Arm Stretch Selfie",
    "Walking Mid Stride Candid Selfie", "Group Arm Stretch Wide Selfie"
  ],
  "Couples Poses": [
    "Side by Side Looking at Camera", "Facing Each Other Close", "One Partner from Behind Hug",
    "Walking Together Hand in Hand", "Forehead to Forehead", "One Partner Looking at Other Candid",
    "Back to Back Stand", "Sitting Together Knees Touching", "One Leaning on Other Shoulder",
    "Laughing Together Candid Walk"
  ],
  "Group Poses": [
    "Straight Line Symmetrical Lineup", "Staggered Depth Triangle Formation", "Candid Walking Group Shot",
    "Seated Group All on Floor", "One Seated Others Standing Around", "All Leaning on Same Wall",
    "Jump Shot Group All Mid Air", "Circle Facing Inward Looking at Camera"
  ],
  "Gym and Fitness": [
    "Double Bicep Flex Front", "Single Arm Bicep Flex Side", "Back Double Bicep Turn Away",
    "Arms Crossed Gym Confident Stand", "Post Workout Hands on Knees Lean", "Equipment Lean Casual Gym",
    "Seated Bench Gym Rest", "Squat Position Hold", "Hands Behind Head Gym Stand",
    "Water Bottle Mid Drink Candid"
  ],
  "Outdoor and Urban": [
    "Rooftop Edge Look Out", "Street Walking Candid", "Park Bench Sit Relaxed",
    "Urban Wall Lean Graffiti Background", "Bridge Railing Lean Forward", "Staircase Step Sit Outdoor",
    "Golden Hour Look Away Stand", "Doorway Frame Stand Urban", "Car Lean Casual",
    "Outdoor Staircase Walk Mid Stride"
  ],
  "Seated and Accessibility": [
    "Wheelchair Front Facing Confident", "Seated Floor Cross Legged", "Chair Sit Side Profile",
    "Bench Outdoor Sit Relaxed", "Seated Arms Crossed Strong", "Seated Hand on Chin Thoughtful",
    "Seated Looking Away Candid", "Seated Forward Lean Engaged"
  ]
};

const images = [
  "https://images.unsplash.com/photo-1520692795856-11f2d65dc9b3?w=500&h=700&fit=crop",
  "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=500&h=700&fit=crop",
  "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=500&h=700&fit=crop",
  "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=500&h=700&fit=crop",
  "https://images.unsplash.com/photo-1512413914488-87c2fb8b0ec3?w=500&h=700&fit=crop",
  "https://images.unsplash.com/photo-1506629082955-511b1aa562c8?w=500&h=700&fit=crop",
  "https://images.unsplash.com/photo-1542206395-9feb3edaa68d?w=500&h=700&fit=crop",
  "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=500&h=700&fit=crop"
];

let generatedPoses = [];
let idCounter = 1;

for (const [category, poses] of Object.entries(posesData)) {
  for (const name of poses) {
    const isEasy = Math.random() > 0.5;
    const diff = isEasy ? 1 : (Math.random() > 0.5 ? 2 : 3);
    const img = images[Math.floor(Math.random() * images.length)];
    
    generatedPoses.push({
      id: `p${idCounter++}`,
      name: name,
      category: category,
      difficulty: diff,
      coachingTimeSeconds: 45,
      savedCount: Math.floor(Math.random() * 5000) + 100,
      image: img,
      description: `Master the ${name} pose with our AI coaching. This pose focuses on body alignment, confidence, and natural presence.`,
      tags: ["fashion", "confidence", category.toLowerCase().split(" ")[0]],
      steps: [
        {
          name: "Base & Feet",
          instruction: "Establish a solid foundation. Make sure your weight is balanced according to the pose."
        },
        {
          name: "Torso & Posture",
          instruction: "Align your hips and shoulders. Keep your core engaged and your posture strong."
        },
        {
          name: "Arms & Expression",
          instruction: "Place your arms naturally and look towards the camera. Hold steady for the capture."
        }
      ]
    });
  }
}

const fileContent = `
export type PoseCategory = ${categories.map(c => `"${c}"`).join(" | ")};

export interface CoachingStep {
  name: string; // e.g. "Feet", "Body", "Arms & Head"
  instruction: string;
}

export interface PoseDefinition {
  id: string;
  name: string;
  category: PoseCategory;
  difficulty: 1 | 2 | 3;
  coachingTimeSeconds: number;
  savedCount: number;
  image: string; // The preview illustration/image
  description: string;
  tags: string[];
  steps: CoachingStep[];
}

export const poseLibrary: PoseDefinition[] = ${JSON.stringify(generatedPoses, null, 2)};
`;

fs.writeFileSync("src/app/data/poses.ts", fileContent);
console.log("Generated poses.ts with " + generatedPoses.length + " poses.");

