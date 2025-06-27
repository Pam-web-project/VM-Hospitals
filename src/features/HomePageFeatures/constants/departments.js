import personSyringeWhite from "@src/assets/svg/person-syringe-white.svg";
import Anesthesiology from '@src/assets/svg/Anesthesiology.svg'
import Diabetology from '@src/assets/svg/Diabetology.svg'
import Cardiology from '@src/assets/svg/Cardiology.svg'
import Dentistry from '@src/assets/svg/Dentistry.svg'
import Orthopedics from '@src/assets/svg/Orthopedics.svg'
import Neurology from '@src/assets/svg/Neurology.svg'

const DEPARTMENTS = [
    {
        id: 1,
        title: "anesthesiology",
        description: "Anesthesiology is vital to ensuring patient safety and comfort during surgeries. With advanced techniques and skilled professionals, our Anesthesiology department provides precise pain management and monitoring, supporting successful surgical outcomes.",
        image: personSyringeWhite,
        icons : Anesthesiology
    },
    {
        id: 2,
        title: "diabetology",
        description: "Diabetes has reached epidemic proportions in the country. It has plagued 50 million people and kills about 4 million people every year. Diabetology department in our hospital addresses various aspects and manifestations of Diabetes.",
        image: personSyringeWhite,
        icons : Diabetology
    },
    {
        id: 3,
        title: "cardiology",
        description:"Cardiovascular diseases remain a leading cause of death worldwide. Our Cardiology department offers advanced diagnostics and treatment for heart conditions, focusing on early detection, prevention, and personalized care to improve heart health and patient outcomes.",
        image: personSyringeWhite,
        icons : Cardiology
    },
    {
        id: 4,
        title: "dentistry",
        description: "Oral health is a crucial part of overall well-being. Our Dentistry department provides comprehensive dental care—from routine check-ups to advanced procedures—ensuring healthy teeth, gums, and confident smiles for patients of all ages.",
        image: personSyringeWhite,
        icons : Dentistry
    },
    {
        id: 5,
        title: "orthopedics",
        description: "Musculoskeletal issues affect millions, limiting mobility and quality of life. Our Orthopedics department specializes in the diagnosis and treatment of bone, joint, and spine conditions, helping patients regain strength, movement, and independence.",
        image: personSyringeWhite,
        icons : Orthopedics
    },
    {
        id: 6,
        title: "neurology",
        description: "Neurological disorders can impact everything from movement to memory. Our Neurology department provides expert care for conditions of the brain, spine, and nerves, using advanced diagnostics and personalized treatment to improve patient outcomes.",
        image: personSyringeWhite,
        icons : Neurology
    },
];

export default DEPARTMENTS; 