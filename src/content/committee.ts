import type { CommitteeGroup } from '@/lib/types'

/**
 * Committee, in display order. Photos go in /public/media/committee/ (square, ~400×400).
 *   { firstName: 'Jane', lastName: 'Doe', organization: 'University of ...', country: 'France',
 *     imageUrl: '/media/committee/JaneDoe.jpg', link: 'https://...' }
 * A group with no members shows "To be announced soon."
 */
// From "EUVIP 2027 committee - 05Dec2026.xlsx" (no e-mail addresses on the public site),
// plus Ahmed Taha and Mohamed Amine Kerkouri, added on 22 Dec 2026.
export const committee: CommitteeGroup[] = [
  {
    title: 'General Chairs',
    members: [
      { firstName: 'Azeddine', lastName: 'Beghdadi', organization: 'Sorbonne Paris Nord University', country: 'France', imageUrl: '' },
      { firstName: 'Faouzi', lastName: 'Alaya-Cheikh', organization: 'NTNU, Gjøvik', country: 'Norway', imageUrl: '' },
    ],
  },
  {
    title: 'Technical Programme Chairs',
    members: [
      { firstName: 'Nuno', lastName: 'Rodrigues', organization: 'Polytechnic University of Leiria', country: 'Portugal', imageUrl: '' },
      { firstName: 'Stefania', lastName: 'Colonnese', organization: 'Sapienza University of Rome', country: 'Italy', imageUrl: '' },
      { firstName: 'Aladine', lastName: 'Chetouani', organization: 'Sorbonne Paris Nord University', country: 'France', imageUrl: '' },
    ],
  },
  {
    title: 'Plenary Session Chairs',
    members: [
      { firstName: 'William', lastName: 'Puech', organization: 'Université de Montpellier', country: 'France', imageUrl: '' },
    ],
  },
  {
    title: 'Special Session Chairs',
    members: [
      { firstName: 'Mihai', lastName: 'Mitrea', organization: 'Institut Polytechnique de Paris', country: 'France', imageUrl: '' },
      { firstName: 'Richard', lastName: 'Jiang', organization: 'Lancaster University', country: 'United Kingdom', imageUrl: '' },
    ],
  },
  {
    title: 'Student Session Chairs',
    members: [
      { firstName: 'Yousra', lastName: 'Taifour', organization: 'Sorbonne Paris Nord University', country: 'France', imageUrl: '' },
      { firstName: 'Nesryne', lastName: 'Mejri', organization: 'University of Luxembourg', country: 'Luxembourg', imageUrl: '' },
    ],
  },
  {
    title: 'Publication Chairs',
    members: [
      { firstName: 'Marouane', lastName: 'Tliba', organization: 'University of Limoges and L2TI, Sorbonne Paris Nord University', country: 'France', imageUrl: '' },
      { firstName: 'Ahmed', lastName: 'Taha', organization: 'University of Luxembourg', country: 'Luxembourg', imageUrl: '' },
      { firstName: 'Caroline', lastName: 'Conti', organization: 'Instituto Universitário de Lisboa (ISCTE-IUL)', country: 'Portugal', imageUrl: '' },
    ],
  },
  {
    title: 'Award Jury Chairs',
    members: [
      { firstName: 'Alessandro', lastName: 'Bruno', organization: 'IULM University, Milan', country: 'Italy', imageUrl: '' },
      { firstName: 'Enjie', lastName: 'Ghorbel', organization: 'ENSI, Tunis', country: 'Tunisia', imageUrl: '' },
      { firstName: 'Amina', lastName: 'Serir', organization: 'USTHB, Algiers', country: 'Algeria', imageUrl: '' },
      { firstName: 'Juana', lastName: 'López Redondo', organization: 'University of Almería', country: 'Spain', imageUrl: '' },
      { firstName: 'Vincent', lastName: 'Gaudilliere', organization: 'Loria, Inria, Université de Lorraine', country: 'France', imageUrl: '' },
    ],
  },
  {
    title: 'Panel Discussion Chairs',
    members: [
      { firstName: 'Lu', lastName: 'Zhang', organization: 'INSA Rennes', country: 'France', imageUrl: '' },
      { firstName: 'Nour', lastName: 'Aburaed', organization: 'University of Dubai', country: 'United Arab Emirates', imageUrl: '' },
    ],
  },
  {
    title: 'Industry Liaison Chairs',
    members: [
      { firstName: 'Joaquin', lastName: 'Olivares', organization: 'University of Cordoba', country: 'Spain', imageUrl: '' },
      { firstName: 'Chouaib', lastName: 'Harik', organization: 'SINTEF Industry, Raufoss', country: 'Norway', imageUrl: '' },
      { firstName: 'Mohamed-Amine', lastName: 'Kerkouri', organization: 'F-Initiatives', country: 'France', imageUrl: '' },
    ],
  },
  {
    title: 'Tutorial Chairs',
    members: [
      { firstName: 'Muzammil', lastName: 'Behzad', organization: 'KFUPM, Dhahran', country: 'Saudi Arabia', imageUrl: '' },
      // TODO: second chair, listed only as "Amine" in the committee sheet (surname and affiliation missing)
    ],
  },
  {
    title: 'Project Dissemination Chairs',
    members: [
      { firstName: 'Anis', lastName: 'Kacem', organization: 'University of Luxembourg', country: 'Luxembourg', imageUrl: '' },
      { firstName: 'Zuheng', lastName: 'Ming', organization: 'Sorbonne Paris Nord University', country: 'France', imageUrl: '' },
    ],
  },
  {
    title: 'Publicity Chairs',
    members: [
      { firstName: 'Fernando', lastName: 'Pereira', organization: 'Universidade de Lisboa', country: 'Portugal', imageUrl: '' },
      { firstName: 'Frederic', lastName: 'Dufaux', organization: 'CNRS, Université Paris-Saclay', country: 'France', imageUrl: '' },
    ],
  },
  {
    title: 'Demo and Exhibition Chairs',
    members: [
      { firstName: 'Iuliia', lastName: 'Tkachenko', organization: 'LIRIS, Lyon', country: 'France', imageUrl: '' },
      { firstName: 'Mohamed', lastName: 'Yagoubi', organization: 'University of Inland Norway, Hamar', country: 'Norway', imageUrl: '' },
    ],
  },
]
