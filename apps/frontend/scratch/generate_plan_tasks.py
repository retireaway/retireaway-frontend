import json

with open('src/data/countries.json', 'r') as f:
    countries = json.load(f)

# Dictionary of tailored tasks per country slug
# Each country must have at least 5 detailed, home-country agnostic tasks for the "Plan" stage.

country_tasks = {
    "portugal": [
        {
            "title": "Set your budget & income picture",
            "description": "Evaluate your passive income and savings to ensure they meet Portugal's minimum financial requirements for a retirement visa, such as the D7 passive income visa (which requires ongoing income of at least the Portuguese minimum wage, approximately €920/month for the primary applicant plus additional percentages for dependents)."
        },
        {
            "title": "Confirm D7 visa eligibility & requirements",
            "description": "Verify that your qualifying income sources (pension, annuities, dividends, rental income, or interest) meet Portuguese consular criteria and determine whether additional savings are recommended for approval."
        },
        {
            "title": "Research regions & shortlist destinations",
            "description": "Compare candidate regions—such as the Silver Coast, the Algarve, Lisbon Metropolitan Area, Porto & the North, or Central Portugal—factoring in climate, cost of living, healthcare infrastructure, and lifestyle preferences."
        },
        {
            "title": "Plan and book a scouting trip",
            "description": "Spend 1 to 3 weeks visiting your shortlisted areas to experience everyday life, explore neighborhoods, evaluate public transit, and connect with local expat and resident communities."
        },
        {
            "title": "Research healthcare access and private insurance",
            "description": "Review private health insurance options required for initial visa approval and learn how access to Portugal's National Health Service (Serviço Nacional de Saúde - SNS) works once residency status is formalized."
        },
        {
            "title": "Consult a cross-border tax specialist",
            "description": "Schedule a consultation with an international tax advisor to understand Portuguese tax residency rules, applicable tax rates, double taxation treaties, and the treatment of foreign pension income and investments."
        },
        {
            "title": "Gather proof-of-income & civil documentation",
            "description": "Collect and prepare required documentation—including 6–12 months of bank statements, certified pension letters, police clearance / criminal background checks, and official apostilled records—ready for the visa pre-application process."
        }
    ],
    "spain": [
        {
            "title": "Evaluate Non-Lucrative Visa (NLV) financial thresholds",
            "description": "Confirm your regular passive income or liquid savings meet the IPREM financial requirements for Spain's Non-Lucrative Residence Visa (approximately 400% of IPREM, or roughly €2,400/month for the primary applicant)."
        },
        {
            "title": "Shortlist autonomous communities & cities",
            "description": "Compare regions like Andalusia, Valencia, Alicante, Catalonia, and Madrid, taking into account climate variations, local cost of living, healthcare facilities, and regional tax nuances."
        },
        {
            "title": "Plan an exploratory visit across target areas",
            "description": "Spend 2 to 4 weeks exploring neighborhoods, public transit convenience, local supermarkets, and expat cultural associations in your preferred Spanish regions."
        },
        {
            "title": "Research comprehensive private health insurance ('sin copago')",
            "description": "Identify a Spanish health insurance policy with zero copays and full coverage (equivalent to the public system), which is mandatory for Non-Lucrative Visa submission."
        },
        {
            "title": "Consult on Spanish tax residency and regional wealth taxes",
            "description": "Meet with a Spanish tax specialist to understand worldwide income tax rates, Beckham Law inapplicability for passive retirees, Modelo 720 asset reporting, and autonomous regional wealth tax exemptions."
        },
        {
            "title": "Prepare and apostille background & civil records",
            "description": "Assemble certified medical certificates, certified police background clearances, pension verification letters, and sworn Spanish translations (Traducción Jurada) required by the consulate."
        }
    ],
    "thailand": [
        {
            "title": "Compare Retirement Visa (Non-Immigrant O-A / O-X) vs. LTR Visa",
            "description": "Analyze eligibility pathways between the standard Non-Immigrant O-A visa (requiring 800,000 THB in a Thai bank or 65,000 THB monthly pension) and the 10-year Long-Term Resident (LTR) Wealthy Pensioner visa ($80k/yr income or $40k/yr income plus $250k investment)."
        },
        {
            "title": "Shortlist retirement hubs across Thailand",
            "description": "Evaluate lifestyle differences between Chiang Mai (mountain tranquility and low cost), Bangkok (metropolitan infrastructure), Hua Hin (relaxed coastal living), and Phuket/Koh Samui (island lifestyle)."
        },
        {
            "title": "Schedule a multi-city scouting journey",
            "description": "Spend 3 to 6 weeks traveling across your target regions during both the cool and hot/monsoon seasons to test weather tolerance, air quality, and local amenities."
        },
        {
            "title": "Review mandatory health insurance requirements",
            "description": "Research compliant medical insurance policies meeting Thai immigration minimums (minimum 3,000,000 THB or $100k coverage depending on the visa tier) and explore top private hospital networks (e.g., Bangkok Hospital, Bumrungrad)."
        },
        {
            "title": "Assess Thai tax residency and foreign remittance rules",
            "description": "Consult an international tax advisor on Revenue Department regulations regarding foreign-sourced income remitted into Thailand within the calendar year."
        },
        {
            "title": "Compile bank financial statements & medical fitness forms",
            "description": "Prepare certified proof of funds, police clearance, and standard physician medical certificates confirming absence of prohibited medical conditions."
        }
    ],
    "malaysia": [
        {
            "title": "Review MM2H and Sarawak MM2H (S-MM2H) eligibility tiers",
            "description": "Compare federal Malaysia My Second Home (MM2H) requirements with regional options like Sarawak MM2H (S-MM2H), reviewing required offshore income, fixed deposit amounts, and annual minimum stay days."
        },
        {
            "title": "Shortlist living destinations in West and East Malaysia",
            "description": "Compare Penang (popular expat island with exceptional food and healthcare), Kuala Lumpur (bustling modern metropolis), Ipoh (serene and affordable), and Kuching (nature and calm)."
        },
        {
            "title": "Plan a comprehensive on-the-ground scouting trip",
            "description": "Spend a few weeks exploring residential neighborhoods, international communities, public transport connectivity, and condominium rental markets."
        },
        {
            "title": "Research private medical insurance and premier hospital networks",
            "description": "Assess medical coverage from local and international insurers for Malaysia's acclaimed private healthcare system (e.g., Gleneagles, Pantai, Prince Court)."
        },
        {
            "title": "Understand territorial taxation and foreign remittance rules",
            "description": "Consult a tax expert to verify Malaysia's territorial tax system, tax exemptions on offshore pension income, and import rules for personal belongings."
        },
        {
            "title": "Gather certified financial proof and character references",
            "description": "Prepare certified copies of liquid asset statements, regular monthly income statements, medical report forms, and Good Conduct Certificates (Letter of Good Conduct)."
        }
    ],
    "mexico": [
        {
            "title": "Verify Temporary vs. Permanent Resident economic solvency",
            "description": "Calculate your monthly passive income or average investment balance over the past 6–12 months against Mexican consular minimum wage / UMA multiplier requirements for Temporary (Residente Temporal) or Permanent (Residente Permanente) status."
        },
        {
            "title": "Explore key retiree communities and microclimates",
            "description": "Compare destinations such as Lake Chapala / Ajijic (temperate weather, largest expat community), San Miguel de Allende (colonial charm and art), Mérida (high safety, cultural warmth), and Puerto Vallarta (coastal vitality)."
        },
        {
            "title": "Conduct an extended scouting stay",
            "description": "Rent an apartment for 2 to 4 weeks in your preferred town to test walkability, grocery shopping, local healthcare accessibility, and community activities."
        },
        {
            "title": "Evaluate healthcare pathways: IMSS vs. Private Health Insurance",
            "description": "Learn how the public IMSS (Instituto Mexicano del Seguro Social) works and compare major private health insurance networks and hospital groups (e.g., Angeles, Star Médica)."
        },
        {
            "title": "Consult a cross-border tax specialist regarding RFC & asset rules",
            "description": "Review tax residency triggers in Mexico, obtaining an RFC (tax identification number), foreign bank account reporting, and real estate ownership rules (Fideicomiso in restricted zones)."
        },
        {
            "title": "Schedule consular appointment and prepare original documentation",
            "description": "Book an appointment at a Mexican consulate and organize stamped original bank statements, proof of pension or investment portfolios, and civil status documents."
        }
    ],
    "panama": [
        {
            "title": "Assess Pensionado Visa eligibility and lifetime pension requirements",
            "description": "Confirm you receive a guaranteed lifetime pension of at least $1,000 USD/month from a government agency, armed forces, or established private pension fund (or $750/month with a $100k real estate purchase)."
        },
        {
            "title": "Review Panama Pensionado discount benefits and import perks",
            "description": "Familiarize yourself with statutory senior discounts (25-50% off utility bills, airline tickets, entertainment, dining, and hotel stays) and duty-free import exemptions for household goods."
        },
        {
            "title": "Shortlist top living areas and microclimates",
            "description": "Compare Boquete (cool mountain climate, lush highlands), Coronado & Pacific Beaches (coastal resort lifestyle), and Panama City (modern high-rise living with world-class infrastructure)."
        },
        {
            "title": "Undertake a targeted scouting trip",
            "description": "Visit Panama City and highland towns over 10–20 days to evaluate road infrastructure, daily expenses, local markets, and expat social networks."
        },
        {
            "title": "Research healthcare facilities and private international insurance",
            "description": "Inspect private hospital networks (such as Hospital Punta Pacífica affiliated with Johns Hopkins Medicine) and compare local hospital HMO plans with international expat policies."
        },
        {
            "title": "Apostille official pension verification & police records",
            "description": "Obtain authenticated and apostilled proof of lifetime pension income and nationwide criminal background checks from authorized government authorities."
        }
    ],
    "costa-rica": [
        {
            "title": "Evaluate Pensionado vs. Rentista residency pathways",
            "description": "Confirm you meet the $1,000/month guaranteed lifetime pension requirement for the Pensionado category, or the $2,500/month for 2 years ($60,000 bank deposit) for the Rentista category."
        },
        {
            "title": "Shortlist regions in the Central Valley and coastal zones",
            "description": "Compare areas such as the Central Valley (Escazú, Santa Ana, Atenas, Grecia) for temperate weather and hospital access, versus Guanacaste (Tamarindo, Playas del Coco) for warm coastal living."
        },
        {
            "title": "Conduct an in-depth exploratory trip",
            "description": "Spend 2 to 4 weeks exploring selected towns during both the dry (verano) and green (invierno) seasons to experience regional weather patterns and road conditions."
        },
        {
            "title": "Understand the CAJA (CCSS) public healthcare and private options",
            "description": "Learn about mandatory registration in the public health system (Caja Costarricense de Seguro Social) upon residency approval, alongside private hospital networks like CIMA, Clínica Bíblica, and INS insurance."
        },
        {
            "title": "Consult on Costa Rican territorial tax and banking laws",
            "description": "Consult a local legal advisor regarding Costa Rica's territorial tax regime (foreign pension is generally tax-exempt locally) and local banking requirements."
        },
        {
            "title": "Authenticate civil documents and police certificates",
            "description": "Obtain certified, apostilled copies of your birth certificate, marriage certificate (if applicable), police background record, and official letter of guaranteed pension."
        }
    ],
    "greece": [
        {
            "title": "Evaluate Financially Independent Person (FIP) visa criteria",
            "description": "Confirm you have demonstrable passive income of at least €2,000/month (+20% for a spouse), or evaluate alternative residency pathways like the Golden Visa property investment program."
        },
        {
            "title": "Research the 7% flat tax regime for foreign retirees",
            "description": "Consult a Greek tax expert to confirm eligibility for Greece's special 7% flat tax rate on foreign pension income and capital distributions for up to 15 years."
        },
        {
            "title": "Shortlist mainland and island retirement locations",
            "description": "Compare Athens Riviera, Peloponnese (Nafplio, Kalamata), Crete (Chania, Heraklion), and the Ionian Islands (Corfu, Lefkada) based on year-round accessibility, healthcare, and cost of living."
        },
        {
            "title": "Plan a scouting trip during off-peak season",
            "description": "Visit during the autumn or spring to experience the community when tourism subsides, checking open businesses, local transportation, and winter climate."
        },
        {
            "title": "Research Greek healthcare and private health coverage",
            "description": "Secure a comprehensive private health insurance policy required for the visa application and explore access to the Greek National Health System (ESY)."
        },
        {
            "title": "Gather certified financial proof and apostilled documents",
            "description": "Compile bank statements, proof of recurring passive income, certified criminal record checks, and obtain official Greek translations for consular filing."
        }
    ],
    "italy": [
        {
            "title": "Confirm Elective Residence Visa (ERV) passive income thresholds",
            "description": "Verify that your verifiable passive income (pensions, annuities, rental income, dividends) exceeds the statutory minimum (typically at least €31,000/year for an individual or €38,000/year for a married couple; work income is strictly excluded)."
        },
        {
            "title": "Explore regional tax incentives (7% flat tax in Southern Italy)",
            "description": "Investigate the attractive 7% flat tax regime for new residents relocating to qualifying municipalities with under 20,000 inhabitants across southern regions (Sicily, Calabria, Sardinia, Campania, Basilicata, Puglia, Molise, Abruzzo)."
        },
        {
            "title": "Shortlist Italian regions and towns",
            "description": "Compare living in Tuscany, Umbria, Le Marche, Puglia, Abruzzo, or Piedmont based on cost of housing, infrastructure, language immersion, and local medical facilities."
        },
        {
            "title": "Book an exploratory trip to visit candidate municipalities",
            "description": "Spend 2 to 3 weeks visiting shortlisted towns, assessing daily life, supermarket access, train connectivity, and winter heating costs in historic properties."
        },
        {
            "title": "Review health coverage and registration with the SSN",
            "description": "Arrange initial private health insurance for the visa stage and learn about voluntarily registering for the Italian National Health Service (Servizio Sanitario Nazionale - SSN) upon residency."
        },
        {
            "title": "Prepare documentation for Codice Fiscale and consular filing",
            "description": "Request an Italian tax code (Codice Fiscale) through the consulate and assemble certified tax returns, pension proofs, lease contracts, and background documents."
        }
    ],
    "france": [
        {
            "title": "Review Long-Stay Visitor Visa (VLS-TS Visiteur) requirements",
            "description": "Confirm you possess sufficient independent financial means (equivalent to the French minimum wage SMIC, approx. €1,400–€1,800/month per person) and sign an undertaking not to engage in professional activity in France."
        },
        {
            "title": "Shortlist French regions and lifestyle environments",
            "description": "Compare areas such as Occitanie, Nouvelle-Aquitaine (Dordogne, Bordeaux), Provence-Alpes-Côte d'Azur, Brittany, or the Loire Valley based on climate, tranquility, and healthcare access."
        },
        {
            "title": "Plan a dedicated scouting trip to prospective towns",
            "description": "Spend 2 to 4 weeks exploring villages and small towns, testing local markets, transport links, seasonal weather, and community openness to newcomers."
        },
        {
            "title": "Understand PUMA (Protection Universelle Maladie) healthcare transition",
            "description": "Secure private health insurance covering 100% of medical and repatriation costs for year one, and understand how to apply for French public healthcare (PUMA / Carte Vitale) after 3 months of stable residency."
        },
        {
            "title": "Consult an international tax advisor on French tax declarations",
            "description": "Analyze double taxation treaties, wealth tax on real estate (IFI), taxation of retirement pensions, and mandatory annual French income tax declaration procedures."
        },
        {
            "title": "Assemble certified financial proofs & lease or title deeds",
            "description": "Compile bank statements, pension award letters, proof of accommodation in France (lease or deed), sworn statement of non-employment, and police clearance."
        }
    ],
    "cyprus": [
        {
            "title": "Examine Category F and Temporary Residence Permit ('Pink Slip') criteria",
            "description": "Review requirements for Category F permanent residence or the renewable visitor visa / pink slip, requiring proof of secure annual passive foreign income (typically €10,000–€15,000+ per applicant)."
        },
        {
            "title": "Investigate Cyprus's Non-Domicile (Non-Dom) tax benefits",
            "description": "Consult a Cypriot tax specialist on the generous non-dom regime, which offers exemption from Special Defence Contribution (SDC) tax on worldwide dividends, interest, and rental income for 17 years."
        },
        {
            "title": "Shortlist coastal and inland districts",
            "description": "Compare Paphos (vibrant expat retiree hub), Limassol (cosmopolitan city), Larnaca (relaxed coastal city with airport convenience), and mountain villages in the Troodos range."
        },
        {
            "title": "Embark on an on-the-ground exploratory tour",
            "description": "Spend 2 weeks assessing neighborhoods, summer heat levels, cost of utilities/air conditioning, and local healthcare clinics."
        },
        {
            "title": "Research healthcare: GeSY public system and private insurance",
            "description": "Determine your eligibility for the General Healthcare System (GeSY) as a permanent resident and compare private health insurance policies for initial residency registration."
        },
        {
            "title": "Prepare financial documentation and local bank transfer plans",
            "description": "Gather authenticated pension letters, bank statements, clean criminal record certificates, and open a Cypriot bank account with initial funds."
        }
    ],
    "malta": [
        {
            "title": "Review Malta Retirement Programme (MRP) & residence options",
            "description": "Evaluate the Malta Retirement Programme (which offers a 15% flat tax on foreign pension income remitted to Malta, subject to a minimum tax of €7,500/year and qualifying property purchase or lease)."
        },
        {
            "title": "Compare living on Malta vs. Gozo",
            "description": "Explore the differences between urban central Malta (Sliema, St. Julian's, Valletta), quieter northern towns (Mellieħa, St. Paul's Bay), and the tranquil, rural island of Gozo."
        },
        {
            "title": "Conduct a scouting visit to inspect residential properties",
            "description": "Spend 1 to 2 weeks exploring rental listings, public bus routes, ferry connections between islands, and grocery costs across different localities."
        },
        {
            "title": "Investigate comprehensive private health insurance requirements",
            "description": "Obtain an EU-compliant private health insurance policy covering all risks across Malta and the European Union, which is a mandatory prerequisite for residency schemes."
        },
        {
            "title": "Consult a Maltese Authorized Registered Mandatory (ARM)",
            "description": "Engage an accredited tax advisor/lawyer (ARM) to manage your formal application under the Malta Retirement Programme and advise on worldwide remittance taxation."
        },
        {
            "title": "Compile apostilled civil and financial records",
            "description": "Gather apostilled police conduct certificates, certified pension statements showing regular remittances, passport copies, and proof of property acquisition or rental."
        }
    ],
    "croatia": [
        {
            "title": "Review Temporary Stay for Non-EU/EEA Retirees & property owners",
            "description": "Understand Croatian Alien Act regulations for temporary stay (privremeni boravak) for other purposes / digital nomads / property owners, including proof of self-sufficiency funds and maximum 1-year non-renewable stay rules."
        },
        {
            "title": "Shortlist coastal and inland destinations",
            "description": "Compare Istria (Poreč, Rovinj), Kvarner (Opatija), Dalmatia (Split, Zadar, Dubrovnik), and Zagreb based on seasonal tourism, winter calm, and medical access."
        },
        {
            "title": "Plan a seasonal scouting visit",
            "description": "Visit in both late spring and off-season winter to observe differences in weather (e.g. Bura winds), closed tourist businesses, and community life."
        },
        {
            "title": "Learn about HZZO mandatory state health insurance registration",
            "description": "Understand the requirement to register with and pay back-contributions to the Croatian Health Insurance Fund (HZZO) upon approval of temporary residency, in addition to initial travel insurance."
        },
        {
            "title": "Obtain an OIB (Croatian Personal Identification Number) & tax advice",
            "description": "Acquire an OIB from the Croatian Tax Administration (Porezna uprava) and review double taxation agreements regarding foreign pension income."
        },
        {
            "title": "Gather certified bank proofs and background clearances",
            "description": "Prepare certified statements of passive income or bank balance, notarized long-term rental contract (ugovor o najmu), and apostilled background checks with certified court translation."
        }
    ],
    "ecuador": [
        {
            "title": "Assess Jubilado (Pensioner) Visa financial thresholds",
            "description": "Confirm your regular lifetime pension meets the statutory minimum (equal to at least 3 monthly minimum wages in Ecuador, roughly $1,380 USD/month, plus $250 per dependent)."
        },
        {
            "title": "Shortlist mountain and coastal destinations",
            "description": "Evaluate Cuenca (high-altitude colonial jewel and top expat hub), Quito / Cumbayá (metropolitan amenities and international airport), and coastal towns like Salinas or Olón."
        },
        {
            "title": "Undertake an altitude and lifestyle scouting trip",
            "description": "Spend 2 to 3 weeks in Cuenca and surrounding areas to test personal adaptation to high elevation (approx. 2,500m/8,200ft) and explore daily transportation and food markets."
        },
        {
            "title": "Research healthcare: IESS public system vs. Private insurance",
            "description": "Explore optional voluntary enrollment in the national social security health system (IESS) as well as affordable local private insurance plans (e.g., Confiamed, SaludSA)."
        },
        {
            "title": "Understand Ecuador's senior citizen benefits (Tercera Edad)",
            "description": "Learn about statutory discounts for residents aged 65+ (including 50% discounts on public transport, utilities, airfare, and VAT tax refunds)."
        },
        {
            "title": "Apostille and translate all official documents into Spanish",
            "description": "Obtain state/federal apostilles on your pension verification letter, police background check, and birth/marriage certificates, followed by certified Spanish translations."
        }
    ],
    "colombia": [
        {
            "title": "Review Migrant (M) Pensionado Visa income requirements",
            "description": "Verify that your monthly pension is equal to at least 3 times the Colombian minimum monthly wage (approx. $1,000–$1,200 USD/month depending on exchange rates)."
        },
        {
            "title": "Shortlist top cities and climate zones",
            "description": "Compare Medellín ('City of Eternal Spring' with advanced healthcare and metro system), the Coffee Triangle (Pereira, Manizales, Armenia for lush nature and tranquility), and Santa Marta (coastal Caribbean)."
        },
        {
            "title": "Plan a multi-week scouting tour",
            "description": "Spend time renting an apartment in neighborhood hotspots (like El Poblado or Laureles in Medellín, or Cerritos in Pereira) to evaluate safety, grocery shopping, and expat groups."
        },
        {
            "title": "Research EPS (Entidades Promotoras de Salud) and private prepagada healthcare",
            "description": "Investigate enrollment in the excellent Colombian public healthcare system (EPS, e.g., Sura, Sanitas) upon getting your Cédula de Extranjería, along with supplemental prepaid medicine (Medicina Prepagada)."
        },
        {
            "title": "Consult a DIAN tax specialist on worldwide income rules",
            "description": "Consult with a Colombian certified accountant to understand tax residency (triggered after 183 days) and tax liabilities on foreign assets and income under DIAN rules."
        },
        {
            "title": "Compile apostilled pension letters and background checks",
            "description": "Obtain official certification of your monthly pension from your pension provider, have it apostilled, and get official certified translations into Spanish."
        }
    ],
    "chile": [
        {
            "title": "Evaluate Temporary Residency for Pensioners / Rentistas (SERMIG)",
            "description": "Verify your eligibility for Chile's Pensioner / Annuitant visa category through the National Migration Service (SERMIG), requiring proof of periodic guaranteed passive income sufficient to support yourself."
        },
        {
            "title": "Shortlist regions across Chile's diverse geography",
            "description": "Compare Santiago's modern eastern communes (Las Condes, Vitacura, Providencia), coastal Viña del Mar/Valparaíso, and the scenic Lake District (Puerto Varas, Pucón)."
        },
        {
            "title": "Conduct an exploratory visit to evaluate infrastructure and climate",
            "description": "Spend 2 to 3 weeks visiting target cities to experience four distinct seasons, evaluate public transit efficiency, and check accessibility to supermarkets and banking."
        },
        {
            "title": "Explore FONASA public healthcare and ISAPRE private networks",
            "description": "Learn about registering with Chile's public health system (FONASA) or choosing private health insurance providers (ISAPREs) with access to top-tier clinics (e.g., Clínica Alemana, Clínica Las Condes)."
        },
        {
            "title": "Consult a tax advisor on Chile's 3-year foreign income tax exemption",
            "description": "Review Chilean tax law, which generally exempts new foreign residents from local income taxes on foreign-source income for their first three years of tax residency."
        },
        {
            "title": "Gather and apostille legal documents for digital SERMIG portal",
            "description": "Assemble certified bank statements, authenticated pension letters, criminal background check with apostille, and valid passport copies for online submission."
        }
    ],
    "dominican-republic": [
        {
            "title": "Review Pensionado / Rentista Law 171-07 requirements",
            "description": "Verify eligibility under Law 171-07, which requires a minimum monthly pension of $1,500 USD for the primary applicant (plus $250 USD per dependent) or $2,000 USD/month for investment rentistas."
        },
        {
            "title": "Explore tax incentives and duty-free import exemptions",
            "description": "Understand statutory benefits including zero tax on foreign pension income, exemption from property transfer tax on the first property purchase, and duty-free import of household goods and a vehicle."
        },
        {
            "title": "Shortlist coastal and mountain communities",
            "description": "Compare Las Terrenas (vibrant European expat beach town on the Samaná peninsula), Puerto Plata/Sosúa/Cabarete (North Coast), Punta Cana (resort style), and Jarabacoa (cool mountain climate)."
        },
        {
            "title": "Conduct a 2-week exploratory trip",
            "description": "Visit multiple coastal towns, checking road conditions, power and water reliability, grocery availability, and local medical clinics."
        },
        {
            "title": "Assess private health insurance options (ARS networks)",
            "description": "Research major Dominican private health insurance plans (ARS Universal, ARS Humano) and explore proximity to modern private hospitals in Santiago and Santo Domingo."
        },
        {
            "title": "Prepare apostilled background records and medical tests",
            "description": "Gather apostilled birth certificates, police records, and pension statements, and prepare for mandatory in-country medical screening during residency processing."
        }
    ],
    "belize": [
        {
            "title": "Review Qualified Retired Persons (QRP) Program criteria",
            "description": "Confirm you meet the Belize Tourism Board (BTB) QRP criteria: age 40+ with a verifiable regular monthly income of at least $2,000 USD from an approved pension or investment source transferred into a Belize bank."
        },
        {
            "title": "Understand QRP tax exemptions and duty-free import privileges",
            "description": "Learn about the full tax exemption on foreign-earned income and capital gains, as well as duty-free importation of personal effects, vehicles, boats, and aircraft within the first year."
        },
        {
            "title": "Shortlist top districts and islands",
            "description": "Compare Ambergris Caye (San Pedro - bustling island lifestyle), Caye Caulker (relaxed Caribbean vibe), Placencia (scenic southern peninsula), and Cayo District (inland rainforest and rivers)."
        },
        {
            "title": "Embark on an on-the-ground scouting trip",
            "description": "Spend 2 to 3 weeks visiting both the Cayes and mainland Belize to evaluate internet reliability, transport options (golf carts, water taxis), and living costs."
        },
        {
            "title": "Plan healthcare access and emergency medical evacuation",
            "description": "Assess local clinic capabilities, understand when private medical care in Belize City or neighboring Chetumal/Mérida (Mexico) is needed, and secure international emergency medical evacuation insurance."
        },
        {
            "title": "Assemble certified bank reference letters and background checks",
            "description": "Compile international bank reference letters, police clearance certificates, certified marriage/birth certificates, and medical test results required by BTB."
        }
    ],
    "philippines": [
        {
            "title": "Review Special Resident Retiree's Visa (SRRV) options via PRA",
            "description": "Evaluate Philippine Retirement Authority (PRA) options, such as SRRV Classic (requiring a $10,000 fixed deposit with a pension of $800/mo, or $20,000 without a pension for applicants 50+) or SRRV Expanded Courtesy."
        },
        {
            "title": "Understand SRRV lifestyle perks and customs duty exemptions",
            "description": "Review benefits including multiple-entry indefinite stay, exemption from exit clearance and travel taxes, and one-time duty-free importation of household goods up to $7,000 USD."
        },
        {
            "title": "Shortlist top Philippine retirement hubs",
            "description": "Compare Dumaguete (friendly 'City of Gentle People' university town), Cebu (commercial hub with premier hospitals), Tagaytay / Baguio (cool highland climates), and Iloilo / Subic Bay."
        },
        {
            "title": "Plan a multi-island scouting journey",
            "description": "Spend 3 to 4 weeks exploring potential communities, testing traffic conditions, neighborhood walkability, and expat community events."
        },
        {
            "title": "Research healthcare: PhilHealth registration and private hospital HMOs",
            "description": "Learn how SRRV holders can enroll in PhilHealth and evaluate private health maintenance organizations (HMOs) and major hospital centers (e.g., St. Luke's, Chong Hua)."
        },
        {
            "title": "Prepare apostilled police clearance and open PRA bank deposit",
            "description": "Secure apostilled national police clearance, medical examination certificate, and prepare to wire the mandatory visa deposit to a designated PRA accredited bank (e.g., DBP, PNB)."
        }
    ],
    "indonesia": [
        {
            "title": "Review Retirement KITAS (E33F / Retirement Visa) requirements",
            "description": "Confirm you meet Indonesia's retirement visa conditions: age 55+, proof of pension/passive income (minimum $1,500–$3,000/month depending on regulations), statement of hiring local domestic support, and lease contract."
        },
        {
            "title": "Shortlist regions in Bali, Lombok, and Java",
            "description": "Compare Sanur (tranquil, mature expat beach town in Bali), Ubud (cultural and wellness haven), Candidasa / North Bali (serene coastal), and Lombok (peaceful island living)."
        },
        {
            "title": "Plan an extended scouting stay in candidate villages",
            "description": "Rent a villa for 3 to 6 weeks to test practical aspects of living, transport options (scooter vs. driver), local food markets (pasar), and internet stability."
        },
        {
            "title": "Research international health insurance and hospital networks",
            "description": "Select comprehensive private health insurance covering premier medical centers in Bali (e.g., BIMC, Siloam) and evacuation coverage to Singapore or Kuala Lumpur for complex procedures."
        },
        {
            "title": "Understand Indonesian property leasehold laws (Hak Sewa)",
            "description": "Learn the legal mechanisms for foreigners leasing property in Indonesia, differences between Hak Sewa (leasehold) and Hak Pakai (right to use), and find reputable notaries."
        },
        {
            "title": "Gather certified documents and engage a licensed visa agent",
            "description": "Compile passport validity (minimum 18 months), proof of pension funds, health and life insurance policies, lease agreement, and engage a registered Indonesian sponsorship sponsor/agent."
        }
    ],
    "uruguay": [
        {
            "title": "Review Legal Residency for Retirees / Rentistas in Uruguay",
            "description": "Examine requirements for Uruguayan permanent residency based on retirement, requiring proof of regular, guaranteed monthly income from pensions or investments (approx. $1,500 USD/month+)."
        },
        {
            "title": "Investigate Uruguay's 10-year foreign tax holiday",
            "description": "Consult an Uruguayan tax expert on the attractive 10-year tax exemption on foreign investment income (interest and dividends) available to new tax residents, or the option to pay a flat 12% permanently."
        },
        {
            "title": "Shortlist residential areas along the coast and inland",
            "description": "Compare Montevideo (cultural capital with historic barrios like Pocitos and Carrasco), Punta del Este (upscale seaside resort with modern amenities), Piriápolis, and tranquil Colonia del Sacramento."
        },
        {
            "title": "Conduct an exploratory scouting visit",
            "description": "Spend 2 to 3 weeks visiting candidate neighborhoods, assessing public security, grocery costs, utility rates, and walking along the coastal rambla."
        },
        {
            "title": "Research healthcare: The Mutualista private-public cooperative system",
            "description": "Explore joining a Mutualista (private hospital health cooperative such as Asociación Española or British Hospital) for affordable, high-quality, comprehensive monthly subscription healthcare."
        },
        {
            "title": "Apostille civil certificates and income verification",
            "description": "Obtain apostilled birth certificates, marriage certificates, police clearances, and income verification letters, ready for Spanish translation by a certified Uruguayan public translator."
        }
    ],
    "austria": [
        {
            "title": "Review Settlement Permit – Gainful Employment Excepted (Niederlassungsbewilligung)",
            "description": "Examine eligibility for Austria's quota-based settlement permit for retirees and persons of independent means, requiring regular passive income of at least twice the ASVG standard rate (approx. €2,200–€3,500/month)."
        },
        {
            "title": "Confirm German language proficiency requirements (A1 level)",
            "description": "Plan to obtain an official German A1 language certificate (ÖSD, Goethe-Institut) or university proof, which is a mandatory prerequisite for the settlement permit application."
        },
        {
            "title": "Shortlist Austrian federal states and cities",
            "description": "Compare Vienna (exceptional public infrastructure and cultural riches), Salzburg (alpine beauty and music festivals), Graz (vibrant and sunny), and Carinthia (picturesque lakes)."
        },
        {
            "title": "Plan a seasonal scouting visit to candidate cities",
            "description": "Spend 2 weeks assessing public transit networks, rental housing markets, heating costs, and accessibility to cultural amenities."
        },
        {
            "title": "Research comprehensive Austrian health insurance (ÖGK / Private)",
            "description": "Arrange private comprehensive health insurance covering all treatments without waiting periods for the visa filing, and evaluate voluntary insurance options through the Österreichische Gesundheitskasse (ÖGK)."
        },
        {
            "title": "Consult a tax advisor and monitor annual quota openings",
            "description": "Review Austrian progressive income tax rules on worldwide income and coordinate with legal counsel to submit your application on January 2nd when annual provincial quotas open."
        }
    ],
    "germany": [
        {
            "title": "Review Residence Permit for Retirement / Self-Sufficiency (§7 AufenthG)",
            "description": "Verify requirements under §7 of the German Residence Act for general residence permits granted to self-funded retirees with demonstrable passive income and substantial savings."
        },
        {
            "title": "Shortlist German states, cities, and regions",
            "description": "Compare living in Berlin, Munich, Freiburg / Black Forest (sunny climate, near Switzerland/France), Lake Constance (Bodensee), or historic towns in Bavaria and the Rhineland."
        },
        {
            "title": "Schedule a multi-week scouting tour",
            "description": "Spend 2 to 3 weeks testing public transit, bike paths, grocery availability, recycling norms, and rental apartment availability in target cities."
        },
        {
            "title": "Secure compliant German health insurance (Krankenversicherung)",
            "description": "Ensure you obtain German-standard comprehensive private health insurance (PKV) that strictly satisfies §193 VVG requirements with no high deductibles or exclusions."
        },
        {
            "title": "Consult a German tax advisor (Steuerberater) on worldwide taxation",
            "description": "Understand German tax residency rules, progressive income tax rates, solidarity surcharges, church tax, and the taxation of foreign pension payouts."
        },
        {
            "title": "Prepare apostilled records, financial statements & German translations",
            "description": "Assemble certified bank statements, pension entitlement letters, proof of accommodation or lease, police clearance, and sworn German translations (beeidigter Übersetzer)."
        }
    ],
    "ireland": [
        {
            "title": "Review Stamp 0 Permission for Persons of Independent Means",
            "description": "Verify eligibility for Ireland's Stamp 0 retirement permission, requiring a verifiable individual income of at least €50,000/year per person (or €100,000 for a couple), plus a substantial financial lump-sum buffer to cover unexpected expenses."
        },
        {
            "title": "Shortlist Irish towns and counties",
            "description": "Compare Dublin suburbs (access to tertiary hospitals and culture), County Galway / Connemara (scenic coastal charm), County Cork (culinary capital and mild climate), and County Kerry."
        },
        {
            "title": "Plan a scouting tour across prospective regions",
            "description": "Spend 2 to 3 weeks exploring rental options, local village amenities, public bus/train lines, and winter weather conditions along the Wild Atlantic Way."
        },
        {
            "title": "Secure comprehensive private medical insurance with full cover",
            "description": "Obtain high-tier private health insurance (e.g., VHI, Laya, Irish Life Health) providing full coverage for all healthcare and hospital treatment in Ireland with no state burden."
        },
        {
            "title": "Consult an Irish tax specialist on remittance basis of taxation",
            "description": "Review Irish tax residence, domicile rules, and the non-domicile remittance basis of taxation for foreign-source income and capital gains."
        },
        {
            "title": "Compile independent accountant-verified financial records",
            "description": "Have an independent Irish-regulated accountant audit and certify your 6-month financial statements, pension documentation, and evidence of substantial liquid wealth."
        }
    ],
    "switzerland": [
        {
            "title": "Review Residence Permit without Gainful Employment (Art. 28 FNIA)",
            "description": "Verify conditions for non-working residence in Switzerland: age 55+, close personal ties to Switzerland, substantial financial wealth to cover all living expenses, and an undertaking not to work in Switzerland."
        },
        {
            "title": "Explore Cantonal lump-sum taxation (Forfait Fiscal / Pauschalbesteuerung)",
            "description": "Consult a Swiss legal and tax specialist on whether lump-sum taxation based on annual living expenses (rather than worldwide income and wealth) is available in your target canton."
        },
        {
            "title": "Shortlist cantons and language regions",
            "description": "Compare cantons across German-speaking (Zurich, Lucerne, Bern), French-speaking (Vaud, Geneva, Valais), and Italian-speaking (Ticino) regions based on tax rates, scenery, and culture."
        },
        {
            "title": "Plan an exploratory visit to evaluate cantonal infrastructure",
            "description": "Spend 2 weeks assessing local municipalities (Gemeinden/Communes), real estate rental availability, public transport (SBB/CFF), and local lifestyle costs."
        },
        {
            "title": "Understand mandatory Swiss basic health insurance (LAMal / KVG)",
            "description": "Review requirements to take out mandatory Swiss basic health insurance within 3 months of taking up residence, comparing Krankenkasse providers and premium deductibles."
        },
        {
            "title": "Prepare extensive financial portfolios and cantonal application dossier",
            "description": "Compile comprehensive asset statements, certified pension letters, police background clearances, CV explaining ties to Switzerland, and submit to the cantonal migration office."
        }
    ],
    "united-kingdom": [
        {
            "title": "Evaluate UK immigration & long-stay pathways",
            "description": "Determine your immigration route (such as Ancestry visa, Global Talent, family/partner connection, or British national status), noting that the UK does not offer a generic direct retirement visa."
        },
        {
            "title": "Shortlist regions across England, Scotland, and Wales",
            "description": "Compare locations such as the South West (Devon, Cornwall), the Cotswolds, Yorkshire, the Scottish Borders, and Edinburgh based on housing affordability, transport, and climate."
        },
        {
            "title": "Conduct an exploratory stay in shortlisted towns",
            "description": "Spend 2 to 3 weeks visiting candidate towns, checking train connections, local GP surgeries, council tax bands, and rental property availability."
        },
        {
            "title": "Understand the Immigration Health Surcharge (IHS) and NHS access",
            "description": "Factor in the mandatory Immigration Health Surcharge (IHS) payable during visa applications to access the National Health Service (NHS), alongside private medical insurance options."
        },
        {
            "title": "Consult a UK tax specialist regarding Statutory Residence Test (SRT)",
            "description": "Seek advice on the UK Statutory Residence Test, reform of non-domicile tax rules, capital gains tax, and the taxation of foreign pension drawdowns."
        },
        {
            "title": "Gather certified financial proof, bank statements, and accommodation records",
            "description": "Assemble comprehensive bank accounts, certified pension records, proof of UK accommodation, and TB test results (if required for your region of departure)."
        }
    ],
    "united-states": [
        {
            "title": "Evaluate long-stay visitor options (B-2 visa) vs. permanent routes",
            "description": "Understand US visa regulations, comparing renewable 6-month tourist stays on a B-2 visa with permanent immigration pathways (such as EB-5 Immigrant Investor or family sponsorship)."
        },
        {
            "title": "Shortlist retirement destinations and climates",
            "description": "Compare popular retiree states—such as Florida (warmth and zero state income tax), Arizona (dry desert climate), the Carolinas (four mild seasons), or Southern California."
        },
        {
            "title": "Plan a multi-state scouting journey",
            "description": "Spend several weeks exploring target communities, inspecting planned retirement villages (e.g. 55+ communities), local grocery prices, sales tax rates, and vehicle necessity."
        },
        {
            "title": "Research US healthcare costs and private health insurance",
            "description": "Analyze private health insurance options and Medicare eligibility rules (noting that new non-citizen arrivals are generally ineligible for Medicare without 5 years of permanent residency and work credits)."
        },
        {
            "title": "Consult a CPA on US worldwide income tax and FATCA/FBAR",
            "description": "Review the Substantial Presence Test for tax residency and understand US IRS tax obligations regarding worldwide income, foreign bank account reporting (FBAR / FinCEN 114), and FATCA."
        },
        {
            "title": "Compile extensive financial solvency proof and ties abroad",
            "description": "Gather audited financial statements, proof of ongoing ties to your home country (for non-immigrant visas), clean police records, and consular documentation."
        }
    ],
    "canada": [
        {
            "title": "Review visitor stay limits, Super Visa, and permanent options",
            "description": "Assess pathways for spending retirement time in Canada, including the Super Visa for parents/grandparents (allowing stays up to 5 years per entry), extended visitor status (up to 6 months), or Provincial Nominee Programs."
        },
        {
            "title": "Shortlist Canadian provinces and cities",
            "description": "Compare Vancouver Island / Victoria (mildest climate in Canada), the Okanagan Valley (sunny wine country), southern Ontario (Niagara region), and Atlantic Canada (Halifax, Charlottetown for affordability)."
        },
        {
            "title": "Conduct a seasonal scouting trip during winter and summer",
            "description": "Experience your target region during both peak summer and peak winter to realistically gauge temperature tolerance, heating requirements, and road conditions."
        },
        {
            "title": "Research private emergency medical and hospitalization insurance",
            "description": "Secure comprehensive Canadian medical insurance from an approved provider (mandatory for Super Visa holders with $100,000+ emergency cover) and understand provincial healthcare wait periods."
        },
        {
            "title": "Consult a Canadian tax accountant on CRA residency status",
            "description": "Review Canada Revenue Agency (CRA) guidelines on factual vs. deemed residency, worldwide income taxation, and foreign property reporting (Form T1135)."
        },
        {
            "title": "Gather financial self-sufficiency proof and civil documentation",
            "description": "Prepare certified investment and pension statements, proof of family sponsorship (if applicable), police background certificates, and complete mandatory immigration medical exams."
        }
    ],
    "australia": [
        {
            "title": "Evaluate long-stay visitor (Subclass 600) vs. Parent & Investor Visas",
            "description": "Examine viable visa pathways, including the Sponsored Parent (Temporary) Subclass 870 visa, Contributory Parent visas, Investor streams, or extended tourist visas, noting the absence of a standalone retiree visa."
        },
        {
            "title": "Shortlist Australian states and lifestyle regions",
            "description": "Compare Queensland (Sunshine Coast, Gold Coast, Brisbane for sub-tropical warmth), Victoria (Melbourne and Mornington Peninsula for arts and culture), Western Australia (Perth for beaches and sun), and Adelaide."
        },
        {
            "title": "Plan a targeted exploratory visit",
            "description": "Spend 3 to 4 weeks exploring suburban and regional communities, testing public transit, evaluating grocery and utility costs, and checking proximity to international airports."
        },
        {
            "title": "Arrange comprehensive Overseas Visitor Health Cover (OVHC)",
            "description": "Purchase compliant Australian private health insurance (OVHC) covering hospital and emergency medical care, which is mandatory for most temporary long-stay visas."
        },
        {
            "title": "Consult an Australian tax specialist (ATO regulations)",
            "description": "Review Australian Taxation Office (ATO) residency tests, capital gains tax, superannuation rules, and double tax agreements impacting foreign pension payments."
        },
        {
            "title": "Assemble certified financial proofs and character checks",
            "description": "Gather certified bank records, pension documentation, national police certificates (NPC), and complete health examinations with approved Bupa / panel physicians."
        }
    ],
    "new-zealand": [
        {
            "title": "Review Temporary Retirement Visitor Visa & Parent Retirement Category",
            "description": "Examine New Zealand's Temporary Retirement Visitor Visa (for age 66+, requiring NZ$750k investment over 2 years, NZ$500k in settlement funds, and NZ$60k/yr income) or the Parent Retirement Resident Visa."
        },
        {
            "title": "Shortlist regions in the North and South Islands",
            "description": "Compare regions such as Nelson / Marlborough (highest sunshine hours), Tauranga / Bay of Plenty (mild coastal climate), Hawke's Bay, Christchurch, and Central Otago."
        },
        {
            "title": "Undertake an extensive exploratory trip across islands",
            "description": "Spend 3 to 4 weeks driving through candidate areas, meeting local community groups, assessing housing quality (insulation and heating), and visiting local medical centers."
        },
        {
            "title": "Obtain comprehensive private travel and health insurance",
            "description": "Secure robust medical and hospitalization insurance covering all pre-existing conditions and medical repatriation for the duration of your stay in New Zealand."
        },
        {
            "title": "Consult an NZ tax specialist on the 4-year temporary tax exemption",
            "description": "Learn about New Zealand's transitional resident rules, which provide a 4-year exemption from New Zealand tax on most foreign-sourced passive income for new residents."
        },
        {
            "title": "Prepare verifiable investment proof and medical panel certificates",
            "description": "Compile certified documentation tracing the legitimate origin of investment funds, bank statements, police clearance certificates, and General Medical Certificate (INZ 1007)."
        }
    ],
    "japan": [
        {
            "title": "Review Long-Stay Tourism Visa for Wealthy Individuals vs. alternative permits",
            "description": "Examine the 1-year Designated Activities visa for sightseeing/recreation (requiring at least 30 million JPY in personal savings for citizens of designated visa-exempt countries), or business manager and spousal pathways."
        },
        {
            "title": "Shortlist Japanese prefectures and regional hubs",
            "description": "Compare Fukuoka (dynamic, affordable, international gateway), Kyoto / Kansai (rich traditional culture), Okinawa (sub-tropical island climate), and Hokkaido (cool summers, winter snow)."
        },
        {
            "title": "Plan an extended seasonal scouting trip",
            "description": "Spend several weeks in residential neighborhoods (machi), navigating public train networks, sampling local markets, and evaluating winter heating and summer humidity."
        },
        {
            "title": "Research private international medical insurance & NHI access",
            "description": "Obtain comprehensive private medical insurance with full emergency and medical evacuation cover required for the Designated Activities visa, and learn about National Health Insurance (NHI)."
        },
        {
            "title": "Learn basic Japanese language (Hiragana/Katakana & daily conversation)",
            "description": "Begin foundational Japanese language study to navigate daily transactions, municipal ward offices (shakusho), public signs, and neighborhood community associations (jichikai)."
        },
        {
            "title": "Prepare authenticated bank balance certificates and itinerary plans",
            "description": "Assemble certified bank balance letters showing equivalent savings, a detailed activity/travel schedule in Japan, and valid passport copies for consular submission."
        }
    ],
    "south-korea": [
        {
            "title": "Review Long-Term Residency (F-2-1) & Real Estate Investment Immigrant System",
            "description": "Evaluate investment residency options (such as the Public Business / Real Estate Investment Immigrant System in Jeju or Incheon Songdo requiring KRW 500M–1B) or points-based F-2 visa."
        },
        {
            "title": "Shortlist Korean regions and lifestyle cities",
            "description": "Compare Seoul Metropolitan Area (world-class transit, hospitals, and culture), Busan (coastal city with beaches and mountains), and Jeju Island (sub-tropical nature and clean air)."
        },
        {
            "title": "Plan a multi-city scouting trip",
            "description": "Spend 2 to 3 weeks using the KTX high-speed rail to explore residential districts, test apartment living (officetel/apartments), and experience local food culture."
        },
        {
            "title": "Understand National Health Insurance Service (NHIS) enrollment",
            "description": "Learn about mandatory registration with South Korea's high-quality National Health Insurance (NHIS) after 6 months of continuous residency, alongside supplemental private health plans."
        },
        {
            "title": "Consult a Korean tax advisor on global income & reporting",
            "description": "Understand National Tax Service (NTS) residency rules, foreign asset reporting thresholds, and double taxation treaty relief on pension remittances."
        },
        {
            "title": "Prepare apostilled documentation and police clearances",
            "description": "Assemble certified investment receipts, criminal record background checks with apostille, and valid passport documentation for the Korea Immigration Service."
        }
    ],
    "taiwan": [
        {
            "title": "Review Taiwan Employment Gold Card & Alien Resident Certificate (ARC)",
            "description": "Examine long-stay options including the Taiwan Employment Gold Card (for qualified professionals/semi-retirees), investment residency, or extended visitor visas."
        },
        {
            "title": "Shortlist Taiwanese cities and cultural hubs",
            "description": "Compare Taipei (cosmopolitan infrastructure, world-class MRT), Kaohsiung (warm southern climate, harbor lifestyle), Taichung (pleasant temperate weather), and Yilan (peaceful coastal countryside)."
        },
        {
            "title": "Conduct an exploratory scouting trip",
            "description": "Spend 2 to 3 weeks visiting target cities, exploring night markets, sampling affordable local dining, and assessing public transportation and pedestrian friendliness."
        },
        {
            "title": "Explore National Health Insurance (NHI) registration and coverage",
            "description": "Learn how foreign ARC holders enroll in Taiwan's world-renowned, affordable National Health Insurance (NHI) scheme after 6 months of continuous stay."
        },
        {
            "title": "Consult on Taiwan tax residency and the Alternative Minimum Tax (AMT)",
            "description": "Consult a tax expert regarding Taiwan's 183-day tax residency rule, progressive income tax brackets, and Basic Income / AMT rules on overseas income."
        },
        {
            "title": "Gather certified credentials and police background checks",
            "description": "Compile authenticated qualification certificates, financial solvency statements, and clean police background records for the National Immigration Agency."
        }
    ],
    "singapore": [
        {
            "title": "Evaluate Long-Term Visit Pass (LTVP) & Global Investor Programme (GIP)",
            "description": "Review eligible pathways for high-net-worth individuals, including family-sponsored Long-Term Visit Passes, the Global Investor Programme, or setting up a family office."
        },
        {
            "title": "Shortlist residential neighborhoods in Singapore",
            "description": "Explore living environments across the East Coast (relaxed seaside park lifestyle), Bukit Timah (green residential enclave), Novena (medical hub proximity), and Orchard / Tanglin."
        },
        {
            "title": "Conduct a cost of living and lifestyle scouting trip",
            "description": "Spend 1 to 2 weeks evaluating high rental costs, dining options (hawker centers vs. restaurants), public transport (MRT), and utility/air conditioning expenses."
        },
        {
            "title": "Research private international health insurance and top hospital networks",
            "description": "Select comprehensive private medical coverage with access to Singapore's premier medical centers (e.g., Mount Elizabeth, Gleneagles, Singapore General Hospital)."
        },
        {
            "title": "Review territorial taxation and zero capital gains tax rules",
            "description": "Consult a Singapore tax specialist on Singapore's territorial tax regime, where foreign-sourced income received in Singapore by individuals is generally exempt from tax."
        },
        {
            "title": "Prepare audited wealth verification and immigration documents",
            "description": "Assemble comprehensive audited net worth statements, source of funds documentation, and passport records for the Immigration & Checkpoints Authority (ICA) or EDB."
        }
    ],
    "united-arab-emirates": [
        {
            "title": "Review Dubai / UAE 5-Year Retirement Visa criteria",
            "description": "Confirm you meet one of the official requirements for retirees age 55+: real estate investment of at least AED 1M (approx. $272k USD), financial savings of AED 1M in a UAE bank, or active income of AED 15,000/month (or AED 20,000 in Dubai)."
        },
        {
            "title": "Shortlist Emirates and residential master communities",
            "description": "Compare living in Dubai (Dubai Marina, Downtown, Palm Jumeirah for luxury city buzz), Abu Dhabi (Saadiyat Island, Yas Island for culture and calm), and Ras Al Khaimah (coastal serenity and mountain views)."
        },
        {
            "title": "Conduct an on-the-ground scouting trip during summer and winter",
            "description": "Visit during both the pleasant winter months (Nov–Mar) and the peak summer months to understand indoor lifestyle adjustments during extreme heat."
        },
        {
            "title": "Research mandatory UAE health insurance tiers",
            "description": "Compare private health insurance policies compliant with Dubai Health Authority (DHA) / Department of Health (DOH) regulations, selecting coverage suited to premier hospitals (e.g., Cleveland Clinic Abu Dhabi, American Hospital Dubai)."
        },
        {
            "title": "Plan personal financial structures under 0% personal income tax",
            "description": "Take advantage of the UAE's 0% personal income and capital gains tax environment by consulting an international wealth manager on international asset protection."
        },
        {
            "title": "Compile bank deposit proof or title deeds for GDRFA submission",
            "description": "Gather certified bank letters showing AED 1M fixed deposit or land department title deeds, health insurance card, and passport copies for the General Directorate of Residency (GDRFA)."
        }
    ],
    "oman": [
        {
            "title": "Review Investor & Long-Stay Residence Options in Oman",
            "description": "Explore the Oman Investor Residency Program (5-year or 10-year residency with qualifying property purchase in Integrated Tourism Complexes - ITCs) or long-term retirement pathways."
        },
        {
            "title": "Shortlist regions: Muscat, Salalah, and coastal towns",
            "description": "Compare Muscat (capital city with rich traditional architecture and modern hospitals), Salalah (cooler summer Khareef monsoon season with green landscapes), and Sur (peaceful coastal heritage)."
        },
        {
            "title": "Conduct a 2-week exploratory trip",
            "description": "Explore traditional souqs, coastal corniche areas, modern shopping malls, and evaluate car rental and driving infrastructure."
        },
        {
            "title": "Research private health insurance and medical facilities",
            "description": "Secure comprehensive private medical insurance with access to leading private hospitals in Muscat (e.g., Muscat Private Hospital, Burjeel Hospital)."
        },
        {
            "title": "Understand local property ownership in ITCs and tax advantages",
            "description": "Learn about buying freehold property in designated ITCs (such as Al Mouj Muscat or Muscat Bay) and benefit from the absence of personal income and capital gains taxes."
        },
        {
            "title": "Gather certified bank statements and real estate contracts",
            "description": "Compile authenticated proof of property investment or bank balances, clean criminal record certificates, and medical fitness checkups for Royal Oman Police (ROP) immigration."
        }
    ],
    "turkey": [
        {
            "title": "Review Short-Term Tourist Residence Permit (Kısa Dönem İkamet İzni)",
            "description": "Examine criteria for Turkey's short-term residence permit based on tourism or real estate ownership (noting minimum property valuation thresholds of $200,000 in major cities)."
        },
        {
            "title": "Shortlist Mediterranean, Aegean, and urban destinations",
            "description": "Compare Antalya / Alanya (popular sunny Mediterranean expat havens), Fethiye / Bodrum (picturesque Aegean coastlines), Izmir, and Istanbul (cultural metropolis)."
        },
        {
            "title": "Plan a multi-week scouting journey",
            "description": "Rent an apartment in candidate seaside towns to evaluate winter quietness, public transport (dolmuş), fresh weekly bazaars, and local cost of living."
        },
        {
            "title": "Arrange Turkish-compliant private health insurance",
            "description": "Purchase private health insurance specifically meeting Göç İdaresi (Directorate of Migration Management) criteria for foreign residence permit applicants under age 65."
        },
        {
            "title": "Obtain a Turkish Tax ID (Vergi Kimlik Numarası) and bank account",
            "description": "Acquire a local tax number online and open a Turkish bank account with funds to demonstrate financial independence for the duration of stay."
        },
        {
            "title": "Prepare notarized rental contracts & apostilled civil records",
            "description": "Get your long-term rental contract notarized with the landlord present, and assemble apostilled background clearances and passport copies for your Göç İdaresi e-ikamet appointment."
        }
    ],
    "morocco": [
        {
            "title": "Review Carte de Séjour for Retirees (Séjour Retraité)",
            "description": "Verify eligibility for Morocco's retirement residency card, requiring proof of opening a Moroccan convertible Dirham bank account and committing to regular monthly transfers of foreign pension funds."
        },
        {
            "title": "Explore Morocco's generous foreign pension tax abatements",
            "description": "Consult a Moroccan tax specialist regarding the substantial 70% to 80% tax deduction on foreign pension income transferred into Moroccan Dirham accounts."
        },
        {
            "title": "Shortlist imperial cities and coastal havens",
            "description": "Compare Marrakech (vibrant cultural oasis and large expat community), Tangier (dynamic port city with European proximity), Essaouira (laid-back coastal artistic town), and Agadir (year-round beach sun)."
        },
        {
            "title": "Conduct a 2 to 3-week scouting trip",
            "description": "Explore riads and apartments, experience medina life vs. modern districts (Guéliz, Hivernage), test French/Arabic communication, and check local food markets."
        },
        {
            "title": "Research private health insurance and modern clinic networks",
            "description": "Secure private international medical insurance covering top-rated private clinics in Casablanca, Marrakech, and Rabat, including medical repatriation coverage."
        },
        {
            "title": "Gather certified pension certificates, lease deeds, and police checks",
            "description": "Assemble certified pension certificates, registered residential rental contracts, police record checks, and submit to the local Préfecture de Police."
        }
    ],
    "tunisia": [
        {
            "title": "Review Carte de Séjour for Foreign Pensioners",
            "description": "Examine requirements for Tunisia's temporary residence card (Carte de Séjour) for retirees, which requires proof of a regular monthly pension transferred into a local Tunisian bank account."
        },
        {
            "title": "Investigate Tunisia's 80% tax relief on transferred foreign pensions",
            "description": "Consult a local tax advisor on the statutory 80% tax abatement granted to foreign retirees on the portion of pension income converted into non-convertible Tunisian Dinars."
        },
        {
            "title": "Shortlist coastal towns and resort areas",
            "description": "Compare Hammamet (tranquil coastal resort town with Mediterranean beaches), Sousse / Monastir (historic coastal cities with modern marinas), La Marsa / Sidi Bou Said near Tunis, and Djerba."
        },
        {
            "title": "Plan an exploratory visit along the Mediterranean coast",
            "description": "Spend 2 weeks assessing seasonal weather, French-language communication in daily life, grocery costs, and local public transport."
        },
        {
            "title": "Assess private clinics and international health insurance",
            "description": "Review Tunisia's reputable private medical clinic network and secure private health insurance covering in-hospital care and medical evacuation."
        },
        {
            "title": "Prepare registered lease contracts, bank certificates, and police records",
            "description": "Obtain a registered lease contract (certificat de résidence), bank income attestation, clean police background check, and apply at the local police station."
        }
    ],
    "georgia": [
        {
            "title": "Evaluate 1-Year Visa-Free Stay and Residence Permit options",
            "description": "Understand Georgia's exceptionally generous 365-day visa-free entry for citizens of over 95 countries, and evaluate permanent pathways through property ownership ($100k+ investment)."
        },
        {
            "title": "Shortlist cities between the Caucasus and the Black Sea",
            "description": "Compare Tbilisi (charming historic capital with vibrant cafe culture and thermal baths), Batumi (sub-tropical Black Sea coastal resort with modern skyscrapers), and Kutaisi."
        },
        {
            "title": "Conduct a 2 to 4-week lifestyle scouting trip",
            "description": "Rent an apartment in central Tbilisi or Batumi, test high-speed internet, explore local farmers' markets (Bazari), and experience the famous Georgian culinary hospitality."
        },
        {
            "title": "Research local private health insurance (GPI, Imedi L, Aldagi)",
            "description": "Compare low-cost, comprehensive local private health insurance plans covering top private hospital networks (e.g., Evex, New Hospitals) across major cities."
        },
        {
            "title": "Consult a tax expert on Georgia's territorial tax & low flat rates",
            "description": "Learn about Georgian tax residency rules (achieved after 183 days) and favorable tax conditions for foreign-source income and real estate."
        },
        {
            "title": "Open a multi-currency Georgian bank account and register address",
            "description": "Open an account at a major bank (Bank of Georgia, TBC Bank) with multi-currency debit cards and secure a notarized rental contract."
        }
    ],
    "montenegro": [
        {
            "title": "Review Temporary Residence based on Real Estate Ownership",
            "description": "Examine Montenegro's straightforward residence permit (boravak) for foreigners who purchase residential real estate (with no statutory minimum value), renewable annually."
        },
        {
            "title": "Shortlist coastal bays and scenic regions",
            "description": "Compare the Bay of Kotor (Kotor, Tivat, Herceg Novi with UNESCO heritage and superyacht marinas), the Budva Riviera, Bar, and the capital Podgorica."
        },
        {
            "title": "Plan a seasonal scouting visit along the Adriatic coast",
            "description": "Spend 2 to 3 weeks visiting coastal towns in both summer and winter to evaluate tourist density, off-season quietness, and local dining options."
        },
        {
            "title": "Research private medical insurance and regional hospital access",
            "description": "Secure private health insurance for the residence application and explore private clinic options in Montenegro or specialized hospitals in neighboring Croatia and Serbia."
        },
        {
            "title": "Understand Montenegro's 9–15% flat income tax rate",
            "description": "Consult a local tax advisor to understand Montenegro's low flat personal income tax and capital gains tax brackets."
        },
        {
            "title": "Compile real estate title deed (List Nepokretnosti) and apostilled police clearance",
            "description": "Gather real estate proof of ownership or rental contract, clean criminal record with apostille, and submit to the local Ministry of Interior (MUP) office."
        }
    ],
    "sri-lanka": [
        {
            "title": "Review Dream Home Visa / Residence Guest Scheme for Retirees",
            "description": "Verify eligibility for Sri Lanka's Dream Home Visa: age 55+, fixed deposit of $15,000 USD in a Sri Lankan bank, and monthly remittances of $1,500 USD for living expenses."
        },
        {
            "title": "Shortlist coastal and hill country destinations",
            "description": "Compare the Southern Coast (Galle, Mirissa, Weligama for beach living and historic fort ambiance), Kandy / Ella (cool scenic highlands and tea estates), and Colombo suburbs."
        },
        {
            "title": "Conduct an in-depth exploratory trip",
            "description": "Spend 3 to 4 weeks traveling between the coastal beaches and central highlands to test climate preferences, internet connectivity, and transport options."
        },
        {
            "title": "Evaluate private hospital facilities and international health insurance",
            "description": "Explore premier private healthcare centers in Colombo (such as Asiri Hospital, Lanka Hospitals, Nawaloka) and secure international medical coverage."
        },
        {
            "title": "Understand foreign banking rules and local currency exchange",
            "description": "Learn about opening a Special Inward Investment Account (SIRA) / Sri Lankan bank account and managing currency exchange from hard currencies into Sri Lankan Rupees (LKR)."
        },
        {
            "title": "Assemble police clearances, medical checks, and financial records",
            "description": "Compile certified bank solvency letters, background clearance certificates, certified marriage/birth certificates, and submit to the Department of Immigration & Emigration."
        }
    ],
    "vietnam": [
        {
            "title": "Examine long-term tourist visas, investor visas, and 5-year exemptions",
            "description": "Review current visa options including renewable 90-day e-visas, investor visa categories (DT1–DT4), or 5-year visa exemption certificates for foreign spouses of Vietnamese citizens."
        },
        {
            "title": "Shortlist retiree-friendly cities and coastal havens",
            "description": "Compare Da Nang (clean coastal city with excellent bridges and beaches), Hoi An (charming historic town), Nha Trang (vibrant beach city), and Da Lat (cool highland mountain climate)."
        },
        {
            "title": "Plan an extended exploratory visit",
            "description": "Spend 4 to 6 weeks renting a serviced apartment in Da Nang or Nha Trang to test food markets, scooter vs. Grab taxi transport, and expat social networks."
        },
        {
            "title": "Research international private health insurance and hospital networks",
            "description": "Select comprehensive private medical coverage with access to international-standard hospitals (e.g., Vinmec, Family Medical Practice, FV Hospital)."
        },
        {
            "title": "Budget for ultra-affordable daily living and rental norms",
            "description": "Calculate your monthly budget in Vietnamese Dong (VND), including modern furnished apartment rentals, dining out, utilities, and high-speed fiber internet."
        },
        {
            "title": "Learn essential Vietnamese phrases and cultural etiquette",
            "description": "Learn foundational conversational phrases for shopping, ordering food, and greeting locals, and understand customary residential registration (tạm trú) procedures."
        }
    ],
    "czech-republic": [
        {
            "title": "Review Long-Term Visa for 'Other' Purposes (Ostatní)",
            "description": "Examine criteria for the Czech long-term visa/residence for other justified purposes, requiring proof of sufficient funds in a bank account (approx. €6,000–€10,000/year) and proof of secured housing."
        },
        {
            "title": "Shortlist Bohemian and Moravian cities",
            "description": "Compare Prague (historic capital with world-class transit and culture), Brno (vibrant second city), Olomouc (picturesque university town), and Český Krumlov."
        },
        {
            "title": "Plan a dedicated scouting tour to prospective neighborhoods",
            "description": "Spend 2 to 3 weeks exploring residential districts (e.g., Vinohrady or Dejvice in Prague), testing tram and metro connections, and checking heating costs in classic buildings."
        },
        {
            "title": "Secure Comprehensive Foreigners' Health Insurance (PVZP)",
            "description": "Obtain statutory comprehensive health insurance from VZP (Pojišťovna VZP) or authorized providers covering complex healthcare without exclusions, as mandated by Czech law."
        },
        {
            "title": "Consult a Czech tax advisor on personal income tax rules",
            "description": "Understand the Czech 15% flat personal income tax rate, worldwide income declarations, and double taxation relief on foreign pensions."
        },
        {
            "title": "Prepare notarized proof of accommodation and apostilled background checks",
            "description": "Obtain an official accommodation confirmation (Doklad o zajištění ubytování) signed by your landlord, apostilled police records, bank statements, and certified Czech court translations."
        }
    ],
    "slovenia": [
        {
            "title": "Review Temporary Residence for Other Justified Reasons",
            "description": "Examine options under the Slovenian Aliens Act for temporary residence for other justified reasons or self-sufficiency, requiring proof of regular monthly income and secure accommodation."
        },
        {
            "title": "Shortlist alpine, coastal, and urban areas",
            "description": "Compare Ljubljana (green European capital with pedestrian-only center), the coastal towns of Piran, Portorož, and Koper, and alpine regions around Lake Bled and Kranjska Gora."
        },
        {
            "title": "Plan a seasonal scouting visit across Slovenia's diverse regions",
            "description": "Spend 2 weeks traveling across the country, evaluating proximity to nature, public healthcare facilities, and ease of road travel to Italy and Austria."
        },
        {
            "title": "Understand Compulsory Health Insurance (ZZZS) and private top-ups",
            "description": "Learn about the high-standard Slovenian healthcare system (ZZZS) and arrange private international health insurance for initial residency processing."
        },
        {
            "title": "Consult a Slovenian tax specialist regarding residency rules",
            "description": "Review tax residency criteria, progressive income tax brackets, and bilateral double tax treaties governing foreign pensions."
        },
        {
            "title": "Assemble certified bank statements, lease contracts, and criminal records",
            "description": "Compile authenticated proof of sufficient financial resources, notarized residential lease agreement, apostilled police clearance, and official Slovenian translations."
        }
    ],
    "netherlands": [
        {
            "title": "Examine long-stay MVV and residence permit pathways",
            "description": "Review Dutch immigration regulations (such as family routes, DAFT for entrepreneurs, or self-sufficiency permits), noting strict conditions for non-EU retirees."
        },
        {
            "title": "Shortlist Dutch cities and provinces",
            "description": "Compare Amsterdam, Utrecht, The Hague (international judicial capital near the sea), Haarlem, and smaller historic towns like Delft or Groningen."
        },
        {
            "title": "Conduct an exploratory scouting trip",
            "description": "Spend 2 to 3 weeks testing bike-friendly infrastructure, public railway connections (NS), housing market competitiveness, and English accessibility in daily life."
        },
        {
            "title": "Understand mandatory Dutch basic health insurance (Basisverzekering)",
            "description": "Learn about the requirement to purchase statutory Dutch basic health insurance (Zorgverzekering) within 4 months of registration, with standard coverage and deductible structures."
        },
        {
            "title": "Consult a Dutch tax advisor on Box 1, 2, and 3 tax rules",
            "description": "Understand the unique Dutch 'Box 3' wealth tax on deemed asset yields, progressive income tax rates, and filing annual tax returns with the Belastingdienst."
        },
        {
            "title": "Gather certified birth/civil records and financial dossiers",
            "description": "Assemble certified, apostilled birth certificates, comprehensive bank statements, proof of accommodation, and prepare for municipal registration (BSN number)."
        }
    ],
    "denmark": [
        {
            "title": "Review EU free movement or self-sufficiency residence requirements",
            "description": "Examine Danish residence rules for self-sufficient individuals or EU citizens, requiring proof of substantial independent financial means and housing."
        },
        {
            "title": "Shortlist Danish cities and coastal islands",
            "description": "Compare Copenhagen (dynamic capital with rich culture and cycling culture), Aarhus (cultural and culinary hub), Odense, and coastal North Zealand."
        },
        {
            "title": "Plan a seasonal scouting visit to test weather and lifestyle",
            "description": "Spend 2 weeks experiencing Danish 'hygge' lifestyle, testing public transit, evaluating grocery costs, and experiencing autumn/winter daylight hours."
        },
        {
            "title": "Understand the Danish public healthcare system (Sundhedskortet)",
            "description": "Learn about accessing Denmark's high-quality public healthcare via the yellow health insurance card (Sundhedskortet) upon obtaining a CPR number and civil registration."
        },
        {
            "title": "Consult a tax expert on Danish worldwide income and wealth taxation",
            "description": "Analyze Danish progressive tax rates, pension taxation agreements, and local municipal tax rules."
        },
        {
            "title": "Assemble certified bank statements and housing documentation",
            "description": "Compile authenticated proof of sufficient funds, registered rental contract, police conduct certificate, and submit to the Danish Agency for International Recruitment and Integration (SIRI)."
        }
    ],
    "norway": [
        {
            "title": "Review Norwegian residence requirements for self-funded stays",
            "description": "Review UDI (Norwegian Directorate of Immigration) regulations for self-supporting individuals, noting specific rules for EU/EEA nationals and limited non-EU retirement permits."
        },
        {
            "title": "Shortlist Norwegian cities and fjord communities",
            "description": "Compare Oslo (modern capital with museums and fjord access), Bergen (gateway to the western fjords), Stavanger, and Trondheim."
        },
        {
            "title": "Conduct an exploratory visit across seasons",
            "description": "Spend 2 to 3 weeks assessing high cost of living, outdoor recreational opportunities, public transport efficiency, and winter climate conditions."
        },
        {
            "title": "Understand the Norwegian National Insurance Scheme (Folketrygden)",
            "description": "Learn about membership in Folketrygden, the public healthcare system (Fastlege GP scheme), and private supplemental health insurance."
        },
        {
            "title": "Consult a Norwegian tax advisor on Skatteetaten rules",
            "description": "Review Norwegian wealth taxes (formuesskatt), income tax brackets, and foreign pension reporting with the Norwegian Tax Administration."
        },
        {
            "title": "Compile certified proof of financial independence and housing",
            "description": "Assemble documented independent income/savings proof, formal rental agreement, clean police records, and schedule a police appointment via the UDI Application Portal."
        }
    ],
    "sweden": [
        {
            "title": "Review Swedish residence regulations for persons with own funds",
            "description": "Examine Swedish Migration Agency (Migrationsverket) criteria for self-sufficient individuals, requiring verifiable passive income or savings to support oneself without working."
        },
        {
            "title": "Shortlist Swedish metropolitan and regional hubs",
            "description": "Compare Stockholm (archipelago capital with world-class amenities), Gothenburg (friendly coastal port city), Malmö (close proximity to Copenhagen), and scenic Skåne."
        },
        {
            "title": "Plan a comprehensive seasonal scouting trip",
            "description": "Spend 2 to 3 weeks testing public transit systems, exploring residential neighborhoods, and assessing winter climate and seasonal lighting."
        },
        {
            "title": "Understand the Swedish healthcare system (Region) & Personnummer",
            "description": "Learn about obtaining a Swedish personal identity number (personnummer) from Skatteverket to unlock access to regional subsidized healthcare and BankID digital services."
        },
        {
            "title": "Consult a Swedish tax advisor on SINK and standard taxation",
            "description": "Review Swedish tax residency rules, special non-resident income tax (SINK) options, and double taxation treaty treatment of foreign pensions."
        },
        {
            "title": "Assemble certified bank proofs and accommodation documents",
            "description": "Gather authenticated bank statements demonstrating independent wealth, residential lease contract, clean criminal background checks, and valid passport copies."
        }
    ],
    "finland": [
        {
            "title": "Review Finnish residence permits on grounds of self-sufficiency / other ties",
            "description": "Examine Finnish Immigration Service (Migri) criteria for residence permits granted based on sufficient independent livelihood and personal ties."
        },
        {
            "title": "Shortlist Finnish cities and regions",
            "description": "Compare Helsinki (coastal capital with premier infrastructure), Tampere (vibrant cultural and lake city), Turku (historic southwestern coastal city), and peaceful Lakeland."
        },
        {
            "title": "Conduct an exploratory visit to test seasonal conditions",
            "description": "Spend 2 weeks assessing public transportation, library/community centers, sauna culture, indoor heating quality, and winter weather resilience."
        },
        {
            "title": "Learn about the Kela public healthcare system and private clinics",
            "description": "Understand registration with Kela (Social Insurance Institution of Finland) for public healthcare access, as well as major private medical networks (e.g., Mehiläinen, Terveystalo)."
        },
        {
            "title": "Consult a Finnish tax expert on Vero tax residency",
            "description": "Review Finnish progressive income tax brackets, municipal taxes, and bilateral tax treaty relief on foreign retirement pensions."
        },
        {
            "title": "Prepare financial statements, housing proofs & Finnish translation",
            "description": "Assemble certified bank statements demonstrating recurring income, residential lease agreement, background clearances, and submit via the Enter Finland portal."
        }
    ]
}

# Verify all countries exist in our lookup
missing = [c['slug'] for c in countries if c['slug'] not in country_tasks]
if missing:
    raise ValueError(f"Missing tasks for: {missing}")

# Assemble output array matching the countries order in src/data/countries.json
output = []
for c in countries:
    slug = c['slug']
    tasks = country_tasks[slug]
    
    if len(tasks) < 5:
        raise ValueError(f"Country {c['name']} has fewer than 5 tasks ({len(tasks)})")
        
    output.append({
        "country": {
            "id": c['id'],
            "slug": c['slug'],
            "name": c['name']
        },
        "tasks": tasks
    })

with open('scratch/plan_tasks.json', 'w') as f:
    json.dump(output, f, indent=2)

print(f"Successfully generated scratch/plan_tasks.json for all {len(output)} countries!")
