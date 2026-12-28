import type { CommitteeGroup } from '@/lib/types'

/**
 * Committee, in display order. Photos go in /public/media/committee/ (square, ~400×400).
 *   { firstName: 'Jane', lastName: 'Doe', organization: 'University of ...', country: 'France',
 *     imageUrl: '/media/committee/JaneDoe.jpg', link: 'https://...' }
 * A group with no members shows "To be announced soon."
 * Where each photo came from: committee-photos.md (next to package.json).
 */
// From "EUVIP 2027 committee - 05Dec2026.xlsx" (no e-mail addresses on the public site),
// plus Ahmed Taha and Mohamed Amine Kerkouri, added on 22 Dec 2026,
// and Lei Jing and Karl Thurnhofer-Hemsi, added on 28 Dec 2026.
export const committee: CommitteeGroup[] = [
  {
    title: 'General Chairs',
    members: [
      { firstName: 'Azeddine', lastName: 'Beghdadi', organization: 'Sorbonne Paris Nord University', country: 'France', imageUrl: '/media/committee/AzeddineBeghdadi.jpg' },
      { firstName: 'Faouzi', lastName: 'Alaya-Cheikh', organization: 'NTNU, Gjøvik', country: 'Norway', imageUrl: '/media/committee/FaouziAlayaCheikh.jpg' },
    ],
  },
  {
    title: 'Technical Programme Chairs',
    members: [
      { firstName: 'Nuno', lastName: 'Rodrigues', organization: 'Polytechnic University of Leiria', country: 'Portugal', imageUrl: '/media/committee/NunoRodrigues.jpg' },
      { firstName: 'Stefania', lastName: 'Colonnese', organization: 'Sapienza University of Rome', country: 'Italy', imageUrl: '/media/committee/StefaniaColonnese.jpg' },
      { firstName: 'Aladine', lastName: 'Chetouani', organization: 'Sorbonne Paris Nord University', country: 'France', imageUrl: '/media/committee/AladineChetouani.jpg' },
    ],
  },
  {
    title: 'Plenary Session Chairs',
    members: [
      { firstName: 'William', lastName: 'Puech', organization: 'Université de Montpellier', country: 'France', imageUrl: '' },
      { firstName: 'Alessandro', lastName: 'Bruno', organization: 'IULM University, Milan', country: 'Italy', imageUrl: '/media/committee/AlessandroBruno.jpg' },
    ],
  },
  {
    title: 'Special Session Chairs',
    members: [
      { firstName: 'Mihai', lastName: 'Mitrea', organization: 'Institut Polytechnique de Paris', country: 'France', imageUrl: '/media/committee/MihaiMitrea.jpg' },
      { firstName: 'Richard', lastName: 'Jiang', organization: 'Lancaster University', country: 'United Kingdom', imageUrl: '/media/committee/RichardJiang.jpg' },
      { firstName: 'Lei', lastName: 'Jing', organization: 'University of Aizu, Fukushima', country: 'Japan', imageUrl: '/media/committee/LeiJing.jpg' },
    ],
  },
  {
    title: 'Student Session Chairs',
    members: [
      { firstName: 'Yousra', lastName: 'Taifour', organization: 'Sorbonne Paris Nord University', country: 'France', imageUrl: '/media/committee/YousraTaifour.jpg' },
      { firstName: 'Nesryne', lastName: 'Mejri', organization: 'University of Luxembourg', country: 'Luxembourg', imageUrl: '/media/committee/NesryneMejri.jpg' },
    ],
  },
  {
    title: 'Publication Chairs',
    members: [
      { firstName: 'Marouane', lastName: 'Tliba', organization: 'University of Limoges and L2TI, Sorbonne Paris Nord University', country: 'France', imageUrl: '/media/committee/MarouaneTliba.jpg' },
      { firstName: 'Ahmed', lastName: 'Taha', organization: 'University of Luxembourg', country: 'Luxembourg', imageUrl: '/media/committee/AhmedTaha.jpg' },
      { firstName: 'Caroline', lastName: 'Conti', organization: 'Instituto Universitário de Lisboa (ISCTE-IUL)', country: 'Portugal', imageUrl: '/media/committee/CarolineConti.jpg' },
    ],
  },
  {
    title: 'Award Jury Chairs',
    members: [
      { firstName: 'Enjie', lastName: 'Ghorbel', organization: 'ENSI, Tunis', country: 'Tunisia', imageUrl: '/media/committee/EnjieGhorbel.jpg' },
      { firstName: 'Amina', lastName: 'Serir', organization: 'USTHB, Algiers', country: 'Algeria', imageUrl: '/media/committee/AminaSerir.jpg' },
      { firstName: 'Juana', lastName: 'López Redondo', organization: 'University of Almería', country: 'Spain', imageUrl: '/media/committee/JuanaLopezRedondo.jpg' },
      { firstName: 'Vincent', lastName: 'Gaudilliere', organization: 'Loria, Inria, Université de Lorraine', country: 'France', imageUrl: '/media/committee/VincentGaudilliere.jpg' },
      { firstName: 'Karl', lastName: 'Thurnhofer-Hemsi', organization: 'University of Málaga', country: 'Spain', imageUrl: '/media/committee/KarlThurnhoferHemsi.jpg' },
    ],
  },
  {
    title: 'Panel Discussion Chairs',
    members: [
      { firstName: 'Lu', lastName: 'Zhang', organization: 'INSA Rennes', country: 'France', imageUrl: '/media/committee/LuZhang.jpg' },
      { firstName: 'Nour', lastName: 'Aburaed', organization: 'University of Dubai', country: 'United Arab Emirates', imageUrl: '/media/committee/NourAburaed.jpg' },
    ],
  },
  {
    title: 'Industry Liaison Chairs',
    members: [
      { firstName: 'Joaquin', lastName: 'Olivares', organization: 'University of Cordoba', country: 'Spain', imageUrl: '/media/committee/JoaquinOlivares.jpg' },
      { firstName: 'Chouaib', lastName: 'Harik', organization: 'SINTEF Industry, Raufoss', country: 'Norway', imageUrl: '/media/committee/ChouaibHarik.jpg' },
      { firstName: 'Mohamed-Amine', lastName: 'Kerkouri', organization: 'F-Initiatives', country: 'France', imageUrl: '/media/committee/MohamedAmineKerkouri.jpg' },
    ],
  },
  {
    title: 'Tutorial Chairs',
    members: [
      { firstName: 'Muzammil', lastName: 'Behzad', organization: 'KFUPM, Dhahran', country: 'Saudi Arabia', imageUrl: '/media/committee/MuzammilBehzad.jpg' },
    ],
  },
  {
    title: 'Project Dissemination Chairs',
    members: [
      { firstName: 'Anis', lastName: 'Kacem', organization: 'University of Luxembourg', country: 'Luxembourg', imageUrl: '/media/committee/AnisKacem.jpg' },
      { firstName: 'Zuheng', lastName: 'Ming', organization: 'Sorbonne Paris Nord University', country: 'France', imageUrl: '/media/committee/ZuhengMing.jpg' },
    ],
  },
  {
    title: 'Publicity Chairs',
    members: [
      { firstName: 'Fernando', lastName: 'Pereira', organization: 'Universidade de Lisboa', country: 'Portugal', imageUrl: '/media/committee/FernandoPereira.jpg' },
      { firstName: 'Frederic', lastName: 'Dufaux', organization: 'CNRS, Université Paris-Saclay', country: 'France', imageUrl: '/media/committee/FredericDufaux.jpg' },
    ],
  },
  {
    title: 'Demo and Exhibition Chairs',
    members: [
      { firstName: 'Iuliia', lastName: 'Tkachenko', organization: 'LIRIS, Lyon', country: 'France', imageUrl: '/media/committee/IuliiaTkachenko.jpg' },
      { firstName: 'Mohamed', lastName: 'Yagoubi', organization: 'University of Inland Norway, Hamar', country: 'Norway', imageUrl: '/media/committee/MohamedYagoubi.jpg' },
    ],
  },
]
