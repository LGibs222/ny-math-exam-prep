import { useState, useEffect, useMemo } from "react";
import { QuickCheck, CategorizeGame, AnimatedVisual, MasteryMap } from "./Engagement.jsx";
import { TTSButton } from "./TTS.jsx";
import { LESSONS } from "./data/lessons.js";
import LessonPlayer from "./LessonPlayer.jsx";
import { MODULE_ENHANCEMENTS } from "./data/moduleEnhancements.js";
import { track, getUser } from "./tracking.js";
import { PRACTICE_BANK } from "./data/practiceBank.js";

// ─── DESIGN SYSTEM (BCBA "Sunrise" card system · OneLove warm palette) ──
// Theme-switching tokens resolve to CSS variables (defined in GlobalStyles);
// fixed warm accents stay concrete. Dark mode flips the vars via [data-theme].
const T = {
  paper:'var(--bg)', paper2:'var(--surface-2)', paper3:'var(--surface)',
  ink:'var(--text)', ink2:'var(--muted)',
  orange:'var(--accent)', orange2:'var(--accent-2)',
  rule:'var(--border)', muted:'var(--muted)',
  green:'var(--green)', greenBg:'var(--green-bg)',
  red:'var(--red)', redBg:'var(--red-bg)',
  hairline:'var(--border)',
  glass:'var(--surface)', solid:'var(--surface-solid)', shadow:'var(--shadow)',
  serif:`Georgia,'Times New Roman',serif`,
  sans:`'Plus Jakarta Sans',system-ui,-apple-system,'Segoe UI',sans-serif`,
};

const baseStyles = {
  html: { background: 'var(--bg)', color: 'var(--text)', fontFamily: T.sans, WebkitFontSmoothing: 'antialiased' },
  cap: { fontFamily: T.sans, fontSize: 11, letterSpacing: '.14em', textTransform: 'uppercase', fontWeight: 700 },
  capSm: { fontFamily: T.sans, fontSize: 10, letterSpacing: '.16em', textTransform: 'uppercase', fontWeight: 700, color: T.muted },
  ital: { fontStyle: 'italic', fontWeight: 400 },
};

// ═══════════════════════════════════════════════════════════════
// EXAM CONTENT · Edit this block to fork a new exam app.
// Everything below the ENGINE divider is generic and can be copied
// verbatim across exam apps. Only the constants in this block differ.
// ═══════════════════════════════════════════════════════════════

const SUBTESTS = {
  MATH: { label:"Mathematics (222)", roman:"II" },
};

const WELCOME = {
  "imprint": "New York State · NYSTCE Multi-Subject: Teachers of Childhood",
  "triBand": [
    "A Course in Four Phases",
    "Part Two · Mathematics (222)"
  ],
  "title": {
    "pre": "Mathematics",
    "italic": "Part Two",
    "post": ""
  },
  "subtitle": "A preparation course for Part Two: Mathematics (222) of the Multi-Subject CST: Teachers of Childhood (Grade 1–Grade 6).",
  "alignment": [
    "NYSTCE 222",
    "NYS Learning Standards",
    "Seven Modules"
  ],
  "steps": [
    [
      "Take the Pretest",
      "Ten questions across the seven modules establish your baseline."
    ],
    [
      "Review Your Results",
      "A domain-by-domain analysis shows precisely where to focus."
    ],
    [
      "Study the Modules",
      "Seven modules with 43 concept lessons that follow the official test framework, then a practice bank to drill by module. Flagged areas come first."
    ],
    [
      "Take the Post-Test",
      "Ten fresh questions measure your growth. Then drill the written assignment."
    ]
  ],
  "subareasHeading": "The Exam Part",
  "subareaWord": "Part",
  "posttestIntro": "fresh questions across the seven modules. Demonstrate the growth of your study.",
  "crSubtitle": "Written assignment · Part Two math misconception analysis",
  "colophon": "Aligned to the NYSTCE Multi-Subject: Teachers of Childhood test design and the New York State Learning Standards.",
  "testFacts": {
    "heading": "Part Two at a Glance",
    "tables": [
      {
        "title": "Part Two · Mathematics (222)",
        "rows": [
          [
            "Format",
            "40 SR items + 1 written assignment"
          ],
          [
            "Time",
            "2 hours 15 minutes"
          ],
          [
            "Weights",
            "SR 80% · written 20%"
          ],
          [
            "Passing score",
            "520"
          ],
          [
            "Calculator",
            "On-screen four-function calculator provided"
          ]
        ]
      },
      {
        "title": "What the 40 Questions Cover",
        "rows": [
          [
            "Number and operations",
            "About 3 items · 5%"
          ],
          [
            "Ratios, proportional relationships, number systems",
            "About 15 items · 30%"
          ],
          [
            "Algebra, measurement, geometry, data",
            "About 17 items · 35%"
          ],
          [
            "Instruction in mathematics",
            "About 5 items · 10%"
          ],
          [
            "Written assignment",
            "1 task · 20%"
          ]
        ]
      }
    ],
    "note": "Each part of the Multi-Subject CST is registered, taken, and passed separately. This course covers Part Two only. Specifications from the official NYSTCE test design (nystce.nesinc.com)."
  }
};

const PRETEST = [
  {
    "s": "MATH",
    "d": "Number Sense & Operations",
    "q": "Evaluate: 36 - 12 ÷ 4 + 2 × 5",
    "a": [
      "40",
      "23",
      "16",
      "43"
    ],
    "c": 3,
    "r": "Compute division and multiplication first: 12 ÷ 4 = 3 and 2 × 5 = 10; then work left to right: 36 - 3 + 10 = 43. The strongest distractor, 23, comes from performing the addition before the subtraction, computing 36 - (3 + 10), a misreading of the order of operations that ranks addition above subtraction; 40 results from computing strictly left to right with no operation precedence at all."
  },
  {
    "s": "MATH",
    "d": "Ratios & Proportional Relationships",
    "q": "In a school library, the ratio of fiction to nonfiction books is 5:3. If the library has 120 nonfiction books, how many books does it have in all?",
    "a": [
      "320",
      "200",
      "192",
      "72"
    ],
    "c": 0,
    "r": "Each ratio part represents 120 ÷ 3 = 40 books, so there are 5 × 40 = 200 fiction books and 200 + 120 = 320 books in all. The strongest distractor, 200, answers a different question, the number of fiction books only, and reflects stopping before combining the parts; 72 comes from multiplying 120 by 3/5, treating nonfiction as the larger ratio part."
  },
  {
    "s": "MATH",
    "d": "Rational & Real Numbers",
    "q": "A pitcher contains 6 cups of lemonade. How many 3/4-cup servings can be poured from the pitcher?",
    "a": [
      "4 1/2",
      "6 3/4",
      "8",
      "1/8"
    ],
    "c": 2,
    "r": "The question asks how many groups of 3/4 are in 6: 6 ÷ 3/4 = 6 × 4/3 = 8 servings. The strongest distractor, 4 1/2, comes from multiplying 6 × 3/4 instead of dividing, the most common error when the divisor is a fraction; 1/8 results from inverting the dividend rather than the divisor."
  },
  {
    "s": "MATH",
    "d": "Rational & Real Numbers",
    "q": "At 6 a.m. the temperature was -8°F. By noon it had risen 15 degrees, and by 9 p.m. it had fallen 6 degrees from its noon reading. What was the temperature at 9 p.m.?",
    "a": [
      "-1°F",
      "1°F",
      "13°F",
      "29°F"
    ],
    "c": 1,
    "r": "Rising 15 degrees from -8°F gives -8 + 15 = 7°F at noon, and falling 6 degrees gives 7 - 6 = 1°F. The strongest distractor, -1°F, reflects a sign error when the temperature crosses zero; 13°F comes from adding the 6-degree drop instead of subtracting it, and 29°F from adding all three magnitudes while ignoring the signs."
  },
  {
    "s": "MATH",
    "d": "Ratios & Proportional Relationships",
    "q": "A school's enrollment grew from 480 students to 552 students in one year. What was the percent increase in enrollment?",
    "a": [
      "13%",
      "15%",
      "7.2%",
      "72%"
    ],
    "c": 1,
    "r": "The increase is 552 - 480 = 72 students, and percent change divides the change by the ORIGINAL amount: 72 ÷ 480 = 0.15 = 15%. The strongest distractor, 13%, divides the increase by the new amount (72 ÷ 552 ≈ 0.13), the classic percent-change error; 72% confuses the raw increase with a percent."
  },
  {
    "s": "MATH",
    "d": "Geometry & Measurement",
    "q": "A circular garden has a diameter of 12 feet. Using 3.14 for pi, what is the approximate area of the garden?",
    "a": [
      "37.68 square feet",
      "452.16 square feet",
      "113.04 square feet",
      "75.36 square feet"
    ],
    "c": 2,
    "r": "The radius is half the diameter, 6 feet, so the area is approximately 3.14 × 6² = 3.14 × 36 = 113.04 square feet. The strongest distractor, 452.16, comes from squaring the diameter instead of the radius (3.14 × 144), which quadruples the area; 37.68 is the circumference (3.14 × 12), the most common formula mix-up."
  },
  {
    "s": "MATH",
    "d": "Algebra & Functions",
    "q": "A taxi company charges a $3.00 pickup fee plus $2.50 per mile. If a ride costs $18.00 in total, how many miles was the ride?",
    "a": [
      "6 miles",
      "7.2 miles",
      "8.4 miles",
      "9 miles"
    ],
    "c": 0,
    "r": "The situation translates to 3 + 2.5m = 18, so 2.5m = 15 and m = 6 miles. The strongest distractor, 7.2, divides the full $18.00 by $2.50 without first removing the pickup fee, the signature two-step equation error; 8.4 adds the fee to the total instead of subtracting it before dividing, and 9 divides by $2.00 rather than $2.50."
  },
  {
    "s": "MATH",
    "d": "Geometry & Measurement",
    "q": "A car travels at a constant speed of 60 miles per hour. What is its speed in feet per second? (1 mile = 5,280 feet)",
    "a": [
      "316,800 feet per second",
      "60 feet per second",
      "880 feet per second",
      "88 feet per second"
    ],
    "c": 3,
    "r": "Convert each unit separately: 60 miles per hour × 5,280 feet per mile = 316,800 feet per hour, and dividing by 3,600 seconds per hour gives 88 feet per second. The strongest distractor, 880, results from dividing by 360 instead of 3,600, a place-value slip; 316,800 converts the distance but never converts hours to seconds."
  },
  {
    "s": "MATH",
    "d": "Data, Statistics & Probability",
    "q": "A bag contains 4 red, 5 blue, and 6 green marbles. If one marble is drawn at random, what is the probability that it is NOT green?",
    "a": [
      "2/5",
      "1/3",
      "3/5",
      "9/14"
    ],
    "c": 2,
    "r": "There are 15 marbles in all, and 4 + 5 = 9 of them are not green, so P(not green) = 9/15 = 3/5; equivalently, 1 - 6/15 = 3/5. The strongest distractor, 2/5, is the probability that the marble IS green; 1/3 reflects the misconception that each of the three colors is equally likely regardless of how many marbles of each color the bag contains."
  },
  {
    "s": "MATH",
    "d": "Teaching Mathematics",
    "q": "A first-grade teacher observes that when adding 5 + 3, several students count out five counters, count out three counters, and then recount the entire group starting from one. Which instructional focus is the most appropriate next step?",
    "a": [
      "Teach students to count on from the larger addend ('five... six, seven, eight')",
      "Begin daily timed fact drills so students commit the sums to memory",
      "Introduce the vertical written algorithm for adding one-digit numbers",
      "Have students repeat the counting-all procedure with larger sets of counters"
    ],
    "c": 0,
    "r": "Counting all is a normal early stage in the addition strategy progression; the developmentally next strategy is counting on from the larger addend, which is more efficient and supports later derived-fact strategies. Timed drills, the strongest distractor, push memorization before students have an efficient strategy to build on, which research on early number development, including the IES practice guides, cautions against."
  }
];

const POSTTEST = [
  {
    "s": "MATH",
    "d": "Number Sense & Operations",
    "q": "Which expression shows the prime factorization of 360?",
    "a": [
      "2² × 3² × 10",
      "2³ × 3² × 5",
      "2³ × 3 × 5",
      "2² × 3³ × 5"
    ],
    "c": 1,
    "r": "Factoring completely gives 360 = 8 × 45 = 2³ × 3² × 5, which checks because 8 × 9 × 5 = 360 and every factor is prime. The strongest distractor, 2² × 3² × 10, also equals 360, but it is not a prime factorization because 10 is composite; 2³ × 3 × 5 equals only 120, and 2² × 3³ × 5 equals 540."
  },
  {
    "s": "MATH",
    "d": "Ratios & Proportional Relationships",
    "q": "On a map, 1.5 inches represents 20 miles. Two towns are 5.25 inches apart on the map. What is the actual distance between the towns?",
    "a": [
      "105 miles",
      "13 1/3 miles",
      "70 miles",
      "157.5 miles"
    ],
    "c": 2,
    "r": "The map distance is 5.25 ÷ 1.5 = 3.5 scale units, and 3.5 × 20 = 70 miles; equivalently, the unit rate is 20 ÷ 1.5 = 13 1/3 miles per inch, and 5.25 × 13 1/3 = 70. The strongest distractor, 105, treats the scale as 1 inch = 20 miles and ignores the 1.5; 13 1/3 stops at the unit rate without applying it to the 5.25-inch distance."
  },
  {
    "s": "MATH",
    "d": "Rational & Real Numbers",
    "q": "Compute: 4 1/3 - 1 3/4",
    "a": [
      "2 7/12",
      "3 5/12",
      "2 5/12",
      "3 7/12"
    ],
    "c": 0,
    "r": "Using twelfths, 4 1/3 = 4 4/12 and 1 3/4 = 1 9/12; since 4/12 is less than 9/12, regroup: 3 16/12 - 1 9/12 = 2 7/12. The strongest distractor, 3 5/12, comes from subtracting the smaller fraction from the larger regardless of order (3/4 - 1/3 = 5/12) while subtracting the whole numbers, the classic smaller-from-larger error carried over from whole-number subtraction."
  },
  {
    "s": "MATH",
    "d": "Ratios & Proportional Relationships",
    "q": "A tablet is on sale for $156 after a 35% discount. What was the original price?",
    "a": [
      "$210.60",
      "$191.00",
      "$445.71",
      "$240.00"
    ],
    "c": 3,
    "r": "The sale price represents 65% of the original, so the original price is 156 ÷ 0.65 = $240, which checks because 35% of 240 is 84 and 240 - 84 = 156. The strongest distractor, $210.60, adds 35% of the SALE price back (156 × 1.35), which fails because the discount was taken from the larger original price; $445.71 divides by the discount rate 0.35 instead of the remaining 0.65."
  },
  {
    "s": "MATH",
    "d": "Rational & Real Numbers",
    "q": "Evaluate: -5 - (-9) + (-3)",
    "a": [
      "-17",
      "7",
      "1",
      "-1"
    ],
    "c": 2,
    "r": "Subtracting a negative adds its opposite: -5 - (-9) + (-3) = -5 + 9 - 3 = 1. The strongest distractor, -17, treats -(-9) as -9 and computes -5 - 9 - 3, the most common double-negative error; 7 comes from additionally changing the final -3 to +3."
  },
  {
    "s": "MATH",
    "d": "Geometry & Measurement",
    "q": "The angles of a triangle measure (2x)°, (3x)°, and (4x)°. What is the measure of the largest angle?",
    "a": [
      "80°",
      "20°",
      "40°",
      "60°"
    ],
    "c": 0,
    "r": "The angle sum of a triangle is 180°, so 2x + 3x + 4x = 9x = 180 and x = 20; the largest angle is 4x = 80°. The strongest distractor, 20°, stops after solving for x without answering the question asked, the most common multi-step algebra error; 40° and 60° are the measures of the other two angles."
  },
  {
    "s": "MATH",
    "d": "Geometry & Measurement",
    "q": "A cube-shaped storage box has edges of 5 inches. How many square inches of cardboard are needed to cover all of its faces with no overlap?",
    "a": [
      "125 square inches",
      "25 square inches",
      "100 square inches",
      "150 square inches"
    ],
    "c": 3,
    "r": "Covering the box requires its surface area, which for a cube is 6 times the area of one face: 6 × (5 × 5) = 150 square inches. The strongest distractor, 125, is the volume (5³), the classic surface area-volume confusion cued by the repeated edge length; 100 counts only the four lateral faces, omitting the top and bottom."
  },
  {
    "s": "MATH",
    "d": "Data, Statistics & Probability",
    "q": "A student scored 78, 85, 92, and 81 on four tests. What must the student score on the fifth test to have a mean of exactly 85 for all five tests?",
    "a": [
      "85",
      "89",
      "84",
      "90"
    ],
    "c": 1,
    "r": "A mean of 85 across five tests requires 5 × 85 = 425 total points; the first four tests total 78 + 85 + 92 + 81 = 336, so the fifth score must be 425 - 336 = 89. The strongest distractor, 85, assumes that scoring the desired mean is sufficient, ignoring that the current mean (336 ÷ 4 = 84) sits below the target and must be pulled up by a score above 85."
  },
  {
    "s": "MATH",
    "d": "Algebra & Functions",
    "q": "A function table shows that when x = 1, y = 7; when x = 2, y = 11; when x = 3, y = 15; and when x = 4, y = 19. Which rule describes the function?",
    "a": [
      "y = x + 6",
      "y = 4x + 3",
      "y = 3x + 4",
      "y = 7x"
    ],
    "c": 1,
    "r": "The outputs increase by 4 for each increase of 1 in x, so the rate of change is 4; since 4(1) + 3 = 7, the rule is y = 4x + 3, which checks for all four pairs. The strongest distractors, y = x + 6 and y = 3x + 4, each fit only the first pair (1 + 6 = 7 and 3 + 4 = 7) and fail at x = 2; a rule must be verified against every row of the table."
  },
  {
    "s": "MATH",
    "d": "Teaching Mathematics",
    "q": "A fifth grader insists that 'multiplying always makes a number bigger' and concludes that 8 × 1/2 = 4 must be wrong. Which instructional response most directly addresses the misconception?",
    "a": [
      "State the rule that multiplying by a number less than one produces a smaller product",
      "Return to whole-number multiplication practice until the basic facts are more secure",
      "Demonstrate the standard algorithm for multiplying a whole number by a fraction",
      "Use an area or grouping model to show 8 × 1/2 as taking one-half of a group of 8"
    ],
    "c": 3,
    "r": "The belief comes from overgeneralizing whole-number multiplication, so the student needs a conceptual model in which multiplication acts as scaling or taking part of a group; an area or grouping model makes visible why 8 × 1/2 = 4 is reasonable. Simply stating the rule, the strongest distractor, replaces one memorized claim with another without rebuilding the meaning of the operation, leaving the underlying whole-number model of multiplication untouched."
  }
];

const MODULES = {
  "Number Sense & Operations": {
    "icon": "🔢",
    "concepts": [
      {
        "title": "Place Value in the Base-Ten System",
        "body": "Each place in a base-ten numeral is worth 10 times the place to its right and one-tenth of the place to its left, and this relationship extends symmetrically across the decimal point. Expect items comparing the values of the same digit in different positions: a 5 in the thousands place (5,000) is 100 times a 5 in the tens place (50), found by dividing the actual values, not by counting digits in the numeral. Reading decimals by place value (0.084 = 84 thousandths) and writing numbers in expanded form are also tested."
      },
      {
        "title": "Properties of Operations",
        "body": "The commutative (a + b = b + a) and associative ((a + b) + c = a + (b + c)) properties reorder and regroup; the distributive property a(b + c) = ab + ac is the only one that breaks a factor apart, and it underlies mental-math strategies like 7 × 98 = 7 × 100 - 7 × 2 as well as the partial products in the standard multiplication algorithm. Identity elements are 0 for addition and 1 for multiplication; subtraction and division are neither commutative nor associative. Exam items typically show a student's computation strategy and ask which property justifies it."
      },
      {
        "title": "Order of Operations",
        "body": "Evaluate grouping symbols first, then exponents, then multiplication AND division together from left to right, then addition AND subtraction together from left to right. The two most-tested traps are treating multiplication as outranking division (48 ÷ 6 × 2 equals 16, not 4) and performing addition before subtraction (36 - 3 + 10 equals 43, not 23); also watch for 3² misread as 3 × 2."
      },
      {
        "title": "Factors, Multiples, and Primes",
        "body": "The greatest common factor (GCF) answers 'largest equal groups with nothing left over,' while the least common multiple (LCM) answers 'when do two repeating cycles align again'; GCF/LCM word problems hinge on choosing the right one. Find both from prime factorizations: the GCF takes the lowest power of each shared prime, the LCM the highest power of every prime that appears. A prime factorization must contain only primes; an expression like 2² × 3² × 10 can equal the target number and still be wrong because 10 is composite."
      },
      {
        "title": "Estimation and Mental Computation",
        "body": "Front-end estimation, rounding, and compatible numbers (25 × 16 = 25 × 4 × 4 = 400) allow quick reasonableness checks, and NYSTCE items often ask which estimate or strategy is valid rather than for an exact answer. Compensation strategies preserve structure: in addition, adding to one addend while subtracting the same amount from the other preserves the sum; in subtraction, adding the same amount to BOTH numbers preserves the difference."
      },
      {
        "title": "Understanding Standard Algorithms",
        "body": "The standard algorithms are condensed place-value reasoning: 'carrying' records a regrouped ten, the partial products in multi-digit multiplication are the distributive property written vertically, and long division repeatedly subtracts place-value chunks (the logic made visible by partial quotients). Items may present a nonstandard but valid student algorithm and ask why it works, or present a buggy algorithm (such as always subtracting the smaller digit from the larger regardless of position) and ask the candidate to diagnose the flaw."
      }
    ],
    "practice": [
      {
        "s": "MATH",
        "d": "Number Sense & Operations",
        "q": "The value of the digit 5 in 35,842 is how many times as great as the value of the digit 5 in 12,358?",
        "a": [
          "100 times as great",
          "1,000 times as great",
          "10 times as great",
          "10,000 times as great"
        ],
        "c": 0,
        "r": "In 35,842 the 5 is in the thousands place, with a value of 5,000; in 12,358 it is in the tens place, with a value of 50. Since 5,000 ÷ 50 = 100, the first 5 is 100 times as great. Candidates who choose 1,000 are typically counting digit positions in the numerals rather than comparing the actual place values by division."
      },
      {
        "s": "MATH",
        "d": "Number Sense & Operations",
        "q": "A third-grade student computes 7 × 98 mentally by finding (7 × 100) - (7 × 2). Which property of operations justifies this strategy?",
        "a": [
          "The associative property, which regroups the factors",
          "The distributive property, which multiplies across a difference",
          "The commutative property, which reorders the factors",
          "The identity property, which multiplies a number by one"
        ],
        "c": 1,
        "r": "Rewriting 98 as (100 - 2) and multiplying each part by 7 applies the distributive property: 7 × (100 - 2) = 7 × 100 - 7 × 2. The associative property is the strongest distractor, but it only regroups factors within a product, as in (25 × 4) × 7; it never breaks one factor into a sum or difference."
      },
      {
        "s": "MATH",
        "d": "Number Sense & Operations",
        "q": "A PTA volunteer has 36 pencils and 48 stickers to assemble into identical goody bags with nothing left over. What is the greatest number of bags she can make?",
        "a": [
          "6 bags",
          "4 bags",
          "144 bags",
          "12 bags"
        ],
        "c": 3,
        "r": "The greatest number of identical bags is the greatest common factor of 36 and 48. Since 36 = 2² × 3² and 48 = 2⁴ × 3, the GCF is 2² × 3 = 12, giving bags of 3 pencils and 4 stickers each. Choosing 144 reflects the most common error, computing the least common multiple instead of the GCF; 6 and 4 are common factors but not the greatest one."
      },
      {
        "s": "MATH",
        "d": "Number Sense & Operations",
        "q": "Evaluate: 48 ÷ 6 × 2 + 3²",
        "a": [
          "13",
          "22",
          "25",
          "19"
        ],
        "c": 2,
        "r": "Division and multiplication are performed left to right: 48 ÷ 6 = 8, then 8 × 2 = 16; adding 3² = 9 gives 25. The strongest distractor, 13, comes from multiplying 6 × 2 first (48 ÷ 12 = 4, plus 9), a classic misreading of the order of operations that treats multiplication as outranking division; 22 results from computing 3² as 3 × 2 = 6."
      }
    ]
  },
  "Ratios & Proportional Relationships": {
    "icon": "⚖️",
    "concepts": [
      {
        "title": "Ratio Reasoning and Equivalent Ratios",
        "body": "A ratio a:b compares two quantities multiplicatively, and equivalent ratios come from multiplying or dividing both parts by the same factor, often organized in ratio tables or tape diagrams. In part-to-part problems (fiction:nonfiction = 5:3), first find the value of one part, then scale up; the total corresponds to the SUM of the parts (8 parts here), a step candidates frequently skip when the question asks for the whole."
      },
      {
        "title": "Unit Rates and Complex Fractions",
        "body": "A unit rate is the amount per one unit of the second quantity and is always found by division; with fractional quantities the computation is a complex fraction, as in 2 1/2 miles in 3/4 hour = 5/2 ÷ 3/4 = 10/3 miles per hour. The dominant error is multiplying the two quantities instead of dividing. Comparing prices, speeds, or recipe strengths almost always means computing and comparing unit rates."
      },
      {
        "title": "Proportional Relationships",
        "body": "A relationship is proportional only if y/x is the same constant for every pair, equivalently y = kx where k is the constant of proportionality; its graph is a straight line through the origin. Relationships of the form y = kx + b with b ≠ 0 are linear but NOT proportional. Always verify a candidate equation against every row of a table, since distractors are built to fit only the first row."
      },
      {
        "title": "Slope and Linear Equations",
        "body": "Slope is the constant rate of change of a non-vertical line: the change in y divided by the change in x between any two of its points; a horizontal line has a slope of 0, and a vertical line has no defined slope. The ratio is the same for every pair of points because the right triangles drawn between points on a line are similar, so their vertical and horizontal legs are proportional. A proportional relationship y = kx is a line through the origin whose slope is the unit rate k, and y = mx + b shifts that line so it crosses the y-axis at b. Tested errors include inverting the ratio (run over rise) and subtracting the coordinates in different orders in the numerator and denominator, which flips the sign."
      },
      {
        "title": "Percent Problems",
        "body": "Translate percent situations into part = percent × whole and identify which piece is unknown. Percent change always divides the change by the ORIGINAL amount, and successive percents multiply (25% off then 8% tax means × 0.75 then × 1.08), never simply add or subtract. To recover an original price after a discount, divide the sale price by (1 - discount rate); dividing by the discount rate itself is a heavily tested error."
      },
      {
        "title": "Multistep Percent Applications",
        "body": "Simple interest is I = Prt, with the rate written as a decimal and the time in years, so $1,200 at 3.5% for 4 years earns 1,200 × 0.035 × 4 = $168. A commission, tip, tax, or markup is a percent of a base amount, and the first question is always which amount the percent is taken of. Percent error compares the size of a mistake with the true value: |estimate - actual| ÷ actual. In multistep problems, label what each number represents before computing, because the usual distractors report an intermediate result (the interest instead of the balance, or the commission instead of total pay)."
      }
    ],
    "practice": [
      {
        "s": "MATH",
        "d": "Ratios & Proportional Relationships",
        "q": "Maria walks 2 1/2 miles in 3/4 of an hour. At this rate, what is her speed in miles per hour?",
        "a": [
          "1 7/8 miles per hour",
          "3 1/4 miles per hour",
          "1 3/4 miles per hour",
          "3 1/3 miles per hour"
        ],
        "c": 3,
        "r": "A unit rate divides distance by time: 2 1/2 ÷ 3/4 = 5/2 × 4/3 = 10/3 = 3 1/3 miles per hour. The strongest distractor, 1 7/8, comes from multiplying 5/2 × 3/4 instead of dividing, the most common complex-fraction error; 3 1/4 results from adding the two quantities and 1 3/4 from subtracting them."
      },
      {
        "s": "MATH",
        "d": "Ratios & Proportional Relationships",
        "q": "A jacket priced at $80 is marked 25% off. An 8% sales tax is then applied to the discounted price. What is the total cost of the jacket?",
        "a": [
          "$64.80",
          "$60.00",
          "$66.40",
          "$55.20"
        ],
        "c": 0,
        "r": "The discounted price is 80 × 0.75 = $60.00, and applying 8% tax to that amount gives 60 × 1.08 = $64.80. The strongest distractor, $66.40, computes the tax on the original $80 price ($6.40) instead of the discounted price; $60.00 omits the tax entirely, and $55.20 subtracts the tax rather than adding it. Successive percents must be applied multiplicatively, each to the running total."
      },
      {
        "s": "MATH",
        "d": "Ratios & Proportional Relationships",
        "q": "A table shows that y = 5 when x = 2, y = 10 when x = 4, and y = 15 when x = 6. Which equation represents the relationship between x and y?",
        "a": [
          "y = x + 3",
          "y = 2.5x",
          "y = 5x",
          "y = x + 2.5"
        ],
        "c": 1,
        "r": "Each y-value is 2.5 times its x-value (5 ÷ 2 = 10 ÷ 4 = 15 ÷ 6 = 2.5), so the constant of proportionality is 2.5 and the equation is y = 2.5x. The strongest distractor, y = x + 3, fits only the first pair (2 + 3 = 5) and fails at x = 4, where it gives 7 rather than 10; a rule must be checked against every row of the table, not just the first."
      },
      {
        "s": "MATH",
        "d": "Ratios & Proportional Relationships",
        "q": "A paint color is made by mixing blue and yellow paint in a ratio of 2:5. How many quarts of blue paint are needed to make 21 quarts of the mixture?",
        "a": [
          "6 quarts",
          "8.4 quarts",
          "15 quarts",
          "10.5 quarts"
        ],
        "c": 0,
        "r": "The mixture has 2 + 5 = 7 equal parts, so each part is 21 ÷ 7 = 3 quarts and the blue paint is 2 × 3 = 6 quarts. The strongest distractor, 8.4 quarts, takes 2/5 of 21, treating the part-to-part ratio as if it were a part-to-whole fraction. 15 quarts is the amount of yellow paint, and 10.5 quarts simply halves the total."
      }
    ]
  },
  "Rational & Real Numbers": {
    "icon": "➗",
    "concepts": [
      {
        "title": "Fraction Operations and Number Sense",
        "body": "Addition and subtraction require common denominators, and only the numerators combine; mixed-number subtraction often requires regrouping, as in 4 1/3 = 3 16/12. Multiplication multiplies straight across, while division multiplies by the reciprocal of the DIVISOR and answers 'how many groups of the divisor fit in the dividend?' The smaller-from-larger bug and adding both numerators and denominators (1/4 + 2/4 = 3/8) are documented misconceptions that appear as distractors."
      },
      {
        "title": "Fractions, Decimals, and Percents as One System",
        "body": "Every rational number has fraction, decimal, and percent forms (3/5 = 0.6 = 60%), and ordering a mixed set requires converting to one common form first. Benchmark fractions (1/4, 1/2, 3/4) speed comparisons. A fraction in lowest terms produces a terminating decimal exactly when its denominator's prime factors are only 2s and 5s; all other denominators produce repeating decimals."
      },
      {
        "title": "Integers and the Rational Number System",
        "body": "Negative numbers are ordered by position on the number line, not by absolute value: -0.8 < -3/4 because -0.8 lies farther left. Subtracting a number is adding its opposite, so -5 - (-9) = 4, and absolute value gives distance from zero. NYSTCE wraps these skills in signed real-world contexts: temperature changes, elevation above and below sea level, and account balances."
      },
      {
        "title": "Integer Exponents and Scientific Notation",
        "body": "Powers with the same base combine by simple rules: multiplying adds the exponents, dividing subtracts them, and raising a power to a power multiplies them. Any nonzero number to the zero power is 1, and a negative exponent means a reciprocal, so 4⁻² = 1/16, not -16. Scientific notation writes a number as a coefficient of at least 1 and less than 10 times a power of 10, as in 0.00052 = 5.2 × 10⁻⁴. To multiply numbers in scientific notation, multiply the coefficients and add the exponents, then readjust if the coefficient has left the 1-to-10 range: (3 × 10⁴)(5 × 10⁻⁷) = 15 × 10⁻³ = 1.5 × 10⁻²."
      },
      {
        "title": "Square Roots, Cube Roots, and Radicals",
        "body": "A square root undoes squaring and a cube root undoes cubing: √49 = 7 because 7² = 49, and the cube root of 64 is 4 because 4³ = 64. The equation x² = 25 has two solutions, 5 and -5, while the symbol √25 names only the positive root. To estimate a root that is not a whole number, bracket it between perfect squares: √50 lies between 7 and 8 because 49 < 50 < 64, and just above 7 because 50 is only 1 more than 49. Radicals simplify by factoring out perfect squares, so √12 = √4 × √3 = 2√3, and a root can be written as a fractional exponent, with √x equal to x raised to the 1/2 power. The signature errors are halving a number instead of taking its root and forgetting the negative solution of an equation."
      },
      {
        "title": "Rational and Irrational Numbers",
        "body": "A rational number can be written as a ratio of two integers with a nonzero denominator, and its decimal form either terminates or repeats; an irrational number cannot, and its decimal goes on forever without repeating. Square roots of whole numbers that are not perfect squares, such as √2 and √12, are irrational, and so is π; the common stand-ins 3.14 and 22/7 are rational approximations, not π itself. A repeating decimal converts to a fraction with algebra: if x = 0.3636..., then 100x = 36.3636..., and subtracting gives 99x = 36, so x = 36/99 = 4/11. Rational approximations place irrational numbers on the number line: √10 is a little more than 3 because 3² = 9, and since 3.1² = 9.61 and 3.2² = 10.24, √10 is between 3.1 and 3.2."
      }
    ],
    "practice": [
      {
        "s": "MATH",
        "d": "Rational & Real Numbers",
        "q": "Which list orders -3/4, 0.6, -0.8, and 2/5 from least to greatest?",
        "a": [
          "-3/4, -0.8, 2/5, 0.6",
          "2/5, 0.6, -3/4, -0.8",
          "-0.8, -3/4, 2/5, 0.6",
          "-0.8, -3/4, 0.6, 2/5"
        ],
        "c": 2,
        "r": "Converting to decimals gives -0.75, 0.6, -0.8, and 0.4, so the correct order is -0.8 < -0.75 < 0.4 < 0.6. The strongest distractor places -3/4 before -0.8, the documented misconception of ordering negative numbers by absolute value as if they were positive; the last option correctly orders the negatives but treats 2/5 (0.4) as greater than 0.6."
      },
      {
        "s": "MATH",
        "d": "Rational & Real Numbers",
        "q": "A recipe calls for 2 2/3 cups of flour. A baker makes 1 1/2 times the recipe. How many cups of flour does the baker need?",
        "a": [
          "4 1/6 cups",
          "2 1/3 cups",
          "1 7/9 cups",
          "4 cups"
        ],
        "c": 3,
        "r": "Convert to improper fractions and multiply: 8/3 × 3/2 = 24/6 = 4 cups. The strongest distractor, 2 1/3, multiplies the whole numbers and the fractions separately (2 × 1 = 2 and 2/3 × 1/2 = 1/3), which leaves out two of the four partial products. 4 1/6 adds the two mixed numbers, and 1 7/9 divides instead of multiplying."
      },
      {
        "s": "MATH",
        "d": "Rational & Real Numbers",
        "q": "Compute: 2/3 + 3/4 - 1/6",
        "a": [
          "1 1/4",
          "1 5/12",
          "4",
          "7/12"
        ],
        "c": 0,
        "r": "With a common denominator of 12, the expression is 8/12 + 9/12 - 2/12 = 15/12 = 1 1/4. The strongest distractor, 4, combines numerators and denominators separately: (2 + 3 - 1)/(3 + 4 - 6) = 4/1, which treats each fraction as two unrelated whole numbers. 1 5/12 stops after the addition, and 7/12 leaves out the first term."
      },
      {
        "s": "MATH",
        "d": "Rational & Real Numbers",
        "q": "Which fraction is closest to 1/2?",
        "a": [
          "3/8",
          "2/3",
          "5/9",
          "7/10"
        ],
        "c": 2,
        "r": "Half of 9 is 4.5, so 5/9 is only half of a ninth (1/18) away from 1/2. The other fractions are farther: 3/8 is 1/8 below 1/2, 2/3 is 1/6 above, and 7/10 is 1/5 above. The strongest distractor, 3/8, has a numerator just under half of its denominator, but one-half of an eighth is a larger gap than one-half of a ninth."
      }
    ]
  },
  "Algebra & Functions": {
    "icon": "📈",
    "concepts": [
      {
        "title": "The Structure of Expressions and Polynomials",
        "body": "In the expression 3x² - 2x + 5 there are three terms; 3 and -2 are coefficients, 5 is a constant, and within the term 3x² the 3 and the x² are factors. Only like terms, which have the same variables raised to the same powers, can be combined, so 3x² + 2x cannot be simplified further. Subtracting a polynomial changes the sign of every one of its terms: (3x² - 2x + 5) - (x² + 4x - 1) = 2x² - 6x + 6. Multiplying two binomials uses the distributive property twice, so (x + 3)(x - 5) = x² - 5x + 3x - 15 = x² - 2x - 15. The most common errors are subtracting only the first term of the second polynomial and combining unlike terms."
      },
      {
        "title": "Expressions and Linear Equations",
        "body": "Solving linear equations relies on inverse operations applied to both sides; when parentheses appear, distribute fully (3(x - 4) = 3x - 12, not 3x - 4) before collecting like terms, then check the solution by substitution. Two-step word problems with a fixed fee plus a rate translate to b + rx = total: subtract the fixed part FIRST, then divide by the rate; dividing the whole total by the rate is the signature error."
      },
      {
        "title": "Inequalities and Systems of Equations",
        "body": "Inequalities are solved like equations with one exception: multiplying or dividing both sides by a negative number reverses the inequality symbol, so -3x > 15 becomes x < -5. A system of two linear equations asks for the values that make both equations true at once, and its solution is the point where the two lines intersect; parallel lines give no solution, and two equations for the same line give infinitely many. Substitution replaces one variable with an equivalent expression, while elimination adds or subtracts the equations so that one variable drops out. Word problems with two unknowns and two conditions, such as 20 tickets sold for $124 in all, with adult tickets at $8 and child tickets at $5, translate into a system: a + c = 20 and 8a + 5c = 124. Check a solution in both equations, because a pair that satisfies only one of them is the classic distractor."
      },
      {
        "title": "Quadratic Expressions and Equations",
        "body": "To factor x² + bx + c, find two numbers that multiply to c and add to b: x² - 5x - 14 = (x - 7)(x + 2) because -7 × 2 = -14 and -7 + 2 = -5. By the zero product property, a product equals zero only when at least one of its factors is zero, so the solutions of (x - 7)(x + 2) = 0 are x = 7 and x = -2. Those solutions are the zeros of the quadratic function, the x-values where its U-shaped graph, a parabola, meets the x-axis. An equation such as x² = 25 is solved by taking square roots and has two solutions, 5 and -5. Always check a factorization by multiplying it back out, since distractors typically have the right numbers with the wrong signs."
      },
      {
        "title": "Functions and Linear Patterns",
        "body": "A function assigns exactly one output to each input. In a table with constant input steps, the constant difference between outputs is the rate of change (slope), so the rule has the form y = mx + b; find b by substituting any known pair, then verify against every row. Proportional functions are the special case b = 0, whose graphs pass through the origin."
      },
      {
        "title": "Function Notation, Domain, and Range",
        "body": "The notation f(x) names the output of function f for the input x; it does not mean f times x. To evaluate, substitute the input everywhere x appears: if f(x) = 2x² - 3x, then f(-2) = 2(4) - 3(-2) = 14. The domain is the set of all allowable inputs and the range is the set of resulting outputs, and a context can restrict them; a function for the cost of n tickets has only whole-number inputs. Key features of a graph describe behavior: the intercepts, where the function is increasing or decreasing, and any maximum or minimum values. The y-intercept is f(0), and the zeros are the inputs where f(x) = 0."
      },
      {
        "title": "Linear, Quadratic, and Exponential Models",
        "body": "A linear function changes by a constant amount over equal intervals, so its table shows constant differences and its graph is a line. An exponential function changes by a constant factor over equal intervals, so its table shows constant ratios: 3, 6, 12, 24 doubles at every step. A quadratic function has constant second differences and a graph that rises and falls, or falls and rises, around a single turning point. To choose a model, ask whether the situation adds the same amount each time (linear, like $50 saved per month) or multiplies by the same factor (exponential, like a population that doubles each hour). Over time, exponential growth overtakes any linear growth, however slowly it starts."
      }
    ],
    "practice": [
      {
        "s": "MATH",
        "d": "Algebra & Functions",
        "q": "Solve for x: 3(x - 4) = 2x + 5",
        "a": [
          "x = 9",
          "x = 17",
          "x = -7",
          "x = 17/5"
        ],
        "c": 1,
        "r": "Distribute first: 3x - 12 = 2x + 5; subtracting 2x and adding 12 to both sides gives x = 17, which checks because 3(17 - 4) = 39 and 2(17) + 5 = 39. The strongest distractor, x = 9, comes from distributing the 3 to x but not to the -4 (writing 3x - 4 = 2x + 5), the most common distribution error; x = -7 reflects a sign error when collecting the constants."
      },
      {
        "s": "MATH",
        "d": "Algebra & Functions",
        "q": "What is the value of 3x² - 2y when x = -4 and y = 5?",
        "a": [
          "-58",
          "38",
          "134",
          "-34"
        ],
        "c": 1,
        "r": "Square first: (-4)² = 16. Then 3 × 16 = 48 and 48 - 2(5) = 38. The strongest distractor, -58, treats (-4)² as -16. The answer 134 multiplies 3 × (-4) before squaring, and -34 treats the exponent as multiplication by 2."
      },
      {
        "s": "MATH",
        "d": "Algebra & Functions",
        "q": "Which expression is equivalent to 4(2x - 3) - (x - 5)?",
        "a": [
          "7x - 17",
          "7x - 7",
          "9x - 17",
          "7x + 2"
        ],
        "c": 1,
        "r": "Distribute the 4 and the subtraction: 8x - 12 - x + 5 = 7x - 7. The strongest distractor, 7x - 17, subtracts x but fails to distribute the negative to the -5. The answer 9x - 17 ignores the subtraction sign for both terms, and 7x + 2 does not distribute the 4 to the -3."
      },
      {
        "s": "MATH",
        "d": "Algebra & Functions",
        "q": "Which inequality gives all solutions of -3x + 7 > 22?",
        "a": [
          "x < -5",
          "x > -5",
          "x < 5",
          "x > 5"
        ],
        "c": 0,
        "r": "Subtract 7 from both sides to get -3x > 15, then divide by -3 and reverse the inequality symbol: x < -5. A check with x = -6 gives 18 + 7 = 25, which is greater than 22. The strongest distractor, x > -5, divides correctly but does not reverse the symbol. The other two options also lose the negative sign."
      }
    ]
  },
  "Geometry & Measurement": {
    "icon": "📐",
    "concepts": [
      {
        "title": "Shapes, Angles, and Symmetry",
        "body": "Shapes are classified by their attributes, and the categories nest: every square is both a rectangle and a rhombus, and every rectangle and rhombus is a parallelogram, but none of those statements reverses. The angles of a triangle sum to 180° and the angles of a quadrilateral sum to 360°. Complementary angles sum to 90°, supplementary angles sum to 180°, and vertical angles, formed opposite each other by intersecting lines, are equal. A figure has line symmetry if a fold along the line makes its halves match, and a regular polygon with n sides has n lines of symmetry. Items may ask for one specific angle, such as the larger of two, so reread the question after solving for x."
      },
      {
        "title": "Perimeter, Area, and Circles",
        "body": "Perimeter measures the boundary in linear units while area measures the interior in square units, and confusing the two is itself a tested error. Key formulas: rectangle A = lw, triangle A = (1/2)bh, parallelogram A = bh, circle A = πr² and C = πd. The dominant circle trap is squaring the diameter instead of the radius, which quadruples the area; composite figures are decomposed into these basic pieces."
      },
      {
        "title": "Surface Area and Volume",
        "body": "Volume fills a solid and uses cubic units: prisms and cylinders use V = Bh where B is the base area, and a cube is V = s³. Surface area totals the areas of ALL faces: a cube has SA = 6s², and unfolding a prism into a net prevents missed faces. Three-dimensional unit conversions cube the linear factor: 1 liter = 1,000 cm³ and 1 m³ = 1,000,000 cm³, so applying a linear conversion factor to a volume is a classic error."
      },
      {
        "title": "Measurement and Unit Conversion",
        "body": "Multiply when converting from larger units to smaller and divide in the other direction; customary anchors include 12 in = 1 ft, 3 ft = 1 yd, 5,280 ft = 1 mi, 16 oz = 1 lb, 8 fl oz = 1 c, 4 qt = 1 gal, while metric conversions move the decimal point. Rate conversions handle numerator and denominator separately: 60 mi/h × 5,280 ft/mi = 316,800 ft/h, then ÷ 3,600 s/h = 88 ft/s. Dimensional analysis, canceling units like common factors, prevents most conversion errors."
      },
      {
        "title": "The Coordinate Plane",
        "body": "Points are ordered pairs (x, y), with quadrant sign patterns (+,+), (-,+), (-,-), (+,-) moving counterclockwise from Quadrant I. The distance between two points that share a y-coordinate is the difference of the x-coordinates, and crossing zero means adding absolute values: from x = -2 to x = 4 is 6 units, not 2. Areas and perimeters of figures plotted on the plane combine these distances with the standard geometry formulas."
      },
      {
        "title": "The Pythagorean Theorem and Distance",
        "body": "In a right triangle with legs a and b and hypotenuse c, a² + b² = c², where the hypotenuse is the longest side, opposite the right angle; conversely, a triangle whose sides satisfy the equation is a right triangle. To find the hypotenuse, add the squares of the legs and take the square root: legs of 6 and 8 give √100 = 10. To find a missing leg, subtract instead: a 17-foot ladder with its base 8 feet from a wall reaches √(289 - 64) = 15 feet. The distance between two points on the coordinate plane is the hypotenuse of a right triangle whose legs are the horizontal and vertical changes, so (1, 2) and (6, 14) are √(5² + 12²) = 13 units apart. The standard errors are adding the legs without squaring, forgetting the square root, and adding the squares when the unknown side is a leg."
      },
      {
        "title": "Transformations, Congruence, and Similarity",
        "body": "Translations (slides), reflections (flips), and rotations (turns) are rigid motions: they preserve side lengths and angle measures, so the image is congruent to the original. On the coordinate plane, reflecting across the x-axis changes the sign of the y-coordinate, and reflecting across the y-axis changes the sign of the x-coordinate. A dilation multiplies every length by a scale factor and keeps every angle, producing a figure that is similar but, unless the factor is 1, not congruent. In similar figures, corresponding sides are proportional: a 4-by-6 photo enlarged to a width of 10 has a scale factor of 2.5 and a length of 15. Lengths scale by the factor, but areas scale by its square, so doubling the sides of a figure multiplies its area by 4."
      }
    ],
    "practice": [
      {
        "s": "MATH",
        "d": "Geometry & Measurement",
        "q": "A rectangular aquarium measures 60 cm long, 30 cm wide, and 40 cm deep. How many liters of water does it hold when completely full? (1 liter = 1,000 cubic centimeters)",
        "a": [
          "7.2 liters",
          "720 liters",
          "72 liters",
          "7,200 liters"
        ],
        "c": 2,
        "r": "The volume is 60 × 30 × 40 = 72,000 cubic centimeters, and dividing by 1,000 cm³ per liter gives 72 liters. The other options are all place-value errors in the conversion: 720 divides by only 100 and 7.2 divides by 10,000. Cubic-unit conversions are a frequent error source because candidates apply linear conversion factors to three-dimensional measures."
      },
      {
        "s": "MATH",
        "d": "Geometry & Measurement",
        "q": "A rectangle on the coordinate plane has vertices at (-2, 3), (4, 3), (4, -1), and (-2, -1). What is its area in square units?",
        "a": [
          "10",
          "20",
          "12",
          "24"
        ],
        "c": 3,
        "r": "The width is the horizontal distance 4 - (-2) = 6 units, and the height is the vertical distance 3 - (-1) = 4 units, so the area is 6 × 4 = 24 square units. The strongest distractor, 20, is the perimeter, 2(6 + 4); 12 results from computing the height as 3 - 1 = 2, ignoring the negative sign when measuring distance across the x-axis."
      },
      {
        "s": "MATH",
        "d": "Geometry & Measurement",
        "q": "A figure is formed by a rectangle that is 10 feet by 6 feet and a right triangle with legs of 4 feet and 6 feet attached along the rectangle's 6-foot side. What is the total area of the figure?",
        "a": [
          "84 square feet",
          "64 square feet",
          "96 square feet",
          "72 square feet"
        ],
        "c": 3,
        "r": "The rectangle's area is 10 × 6 = 60 square feet and the triangle's area is (1/2)(4)(6) = 12 square feet, for a total of 72 square feet. The strongest distractor, 84, omits the 1/2 in the triangle formula and adds 24. The answer 64 adds the 4-foot leg rather than an area, and 96 treats the whole figure as a 16-by-6 rectangle."
      },
      {
        "s": "MATH",
        "d": "Geometry & Measurement",
        "q": "A bicycle wheel has a radius of 14 inches. About how far does the bicycle travel in one full rotation of the wheel? (Use 22/7 for π.)",
        "a": [
          "28 inches",
          "44 inches",
          "88 inches",
          "616 inches"
        ],
        "c": 2,
        "r": "One rotation covers the circumference: C = 2πr = 2 × 22/7 × 14 = 88 inches. The strongest distractor, 44 inches, multiplies π by the radius instead of the diameter. 616 is the area of the wheel in square inches (πr²), a different measure, and 28 inches is only the diameter."
      }
    ]
  },
  "Data, Statistics & Probability": {
    "icon": "📊",
    "concepts": [
      {
        "title": "Center, Outliers, and Simple Probability",
        "body": "The mean (sum ÷ count) is sensitive to outliers, while the median (middle of the ordered data) and mode are resistant, so a single low outlier drags the mean below the median. Backwards mean problems work from total points: a target mean of 85 on five tests requires 425 total points. Probability is favorable outcomes ÷ total equally likely outcomes, with P(not A) = 1 - P(A); outcomes are weighted by how many objects of each kind exist, not by how many categories there are."
      },
      {
        "title": "Data Displays and Variability",
        "body": "Bar graphs and picture graphs compare counts across categories, while line plots (dot plots), histograms, and box plots show how numerical data are distributed. A box plot is drawn from the five-number summary: minimum, first quartile, median, third quartile, and maximum. The range, maximum minus minimum, describes the spread of all the data, while the interquartile range, Q3 - Q1, describes the spread of the middle half and resists outliers. The mean absolute deviation is the average distance of the data values from the mean: for 2, 4, 6, 8, 10 the mean is 6, the distances are 4, 2, 0, 2, 4, and the MAD is 12 ÷ 5 = 2.4. A larger IQR or MAD means the data are more spread out, not that the values are larger."
      },
      {
        "title": "Sampling and Comparing Populations",
        "body": "A population is the whole group of interest, and a sample is the part actually measured. A sample supports inferences about the population only if it is representative, and random sampling, in which every member has an equal chance of being chosen, is the best way to get one. Convenience samples, such as the first students to arrive or the members of one club, are likely to be biased because they overrepresent some groups. Larger random samples give more reliable estimates, and repeated samples from the same population vary somewhat from one to the next. To compare two populations, compare both their centers and their spreads: a difference in means matters more when each group's values cluster tightly than when the distributions overlap heavily."
      },
      {
        "title": "Compound Events and Probability Models",
        "body": "A probability model lists every outcome in the sample space with its probability, and the probabilities sum to 1. For independent events, where one outcome does not affect the other, multiply: the probability of heads on a coin and a number greater than 4 on a number cube is 1/2 × 2/6 = 1/6. Events are dependent when the first outcome changes the second, as in drawing without replacement: from a bag of 3 red and 5 blue marbles, the probability of two reds is 3/8 × 2/7 = 3/28. Organized lists, tables, and tree diagrams display all the outcomes of a compound event. Experimental probability comes from observed trials and tends toward the theoretical value as the number of trials grows, so a short run of results does not make any outcome more likely on the next trial."
      },
      {
        "title": "Scatter Plots and Two-Way Tables",
        "body": "A scatter plot graphs paired numerical data, one point for each individual, to show whether two variables are associated. The association is positive if the variables tend to increase together and negative if one tends to decrease as the other increases, and it is stronger the more closely the points follow a pattern. When the pattern is roughly linear, a line of fit summarizes it: the slope estimates the change in y for each one-unit change in x, and the line supports predictions within the range of the data. Outliers are points far from the overall pattern, and clusters are groups of points close together. A two-way table organizes counts for two categorical variables, and comparing row or column percentages, not raw counts, shows whether the variables are associated. Association does not establish causation."
      }
    ],
    "practice": [
      {
        "s": "MATH",
        "d": "Data, Statistics & Probability",
        "q": "A class's quiz scores are 82, 85, 88, 90, and 35. Which statement correctly compares the mean and the median of this data set?",
        "a": [
          "The median (85) is greater than the mean (76) because the low outlier pulls the mean down",
          "The mean (85) is greater than the median (76) because the low outlier pulls the median down",
          "The mean and the median both equal 76 because the data are evenly distributed",
          "The median (85) is less than the mean (88) because outliers do not affect the mean"
        ],
        "c": 0,
        "r": "The sum is 82 + 85 + 88 + 90 + 35 = 380, so the mean is 380 ÷ 5 = 76; ordering the data (35, 82, 85, 88, 90) gives a median of 85. A single low outlier pulls the mean toward itself while leaving the median, a resistant measure, essentially unchanged, so the median exceeds the mean. The strongest distractor simply swaps the two measures, the most common confusion about which statistic outliers affect."
      },
      {
        "s": "MATH",
        "d": "Data, Statistics & Probability",
        "q": "For the data set 3, 8, 8, 10, 11, 14, which statement is true?",
        "a": [
          "The mean and the median are equal.",
          "The mode is greater than the median.",
          "The range of the data set is 14.",
          "The median of the data set is 8."
        ],
        "c": 0,
        "r": "The sum is 54, so the mean is 54 ÷ 6 = 9. With six ordered values, the median is the average of the third and fourth: (8 + 10) ÷ 2 = 9. The strongest distractor gives the median as 8, taking the third value instead of averaging the two middle values. The mode (8) is less than the median, and the range is 14 - 3 = 11."
      },
      {
        "s": "MATH",
        "d": "Data, Statistics & Probability",
        "q": "A fair coin is flipped and a fair number cube with faces numbered 1 through 6 is rolled. What is the probability of getting heads and a number greater than 4?",
        "a": [
          "5/6",
          "1/6",
          "1/12",
          "1/3"
        ],
        "c": 1,
        "r": "The events are independent, so multiply: P(heads) = 1/2 and P(5 or 6) = 2/6 = 1/3, giving 1/2 × 1/3 = 1/6. The strongest distractor, 1/12, counts only one face as greater than 4. The answer 5/6 adds the two probabilities, and 1/3 ignores the coin."
      },
      {
        "s": "MATH",
        "d": "Data, Statistics & Probability",
        "q": "A data set has a minimum of 10, a first quartile of 18, a median of 25, a third quartile of 30, and a maximum of 41. What is the interquartile range?",
        "a": [
          "12",
          "7",
          "25",
          "31"
        ],
        "c": 0,
        "r": "The interquartile range is the third quartile minus the first quartile: 30 - 18 = 12. It measures the spread of the middle half of the data and is the length of the box in a box plot. The strongest distractor, 31, is the range (41 - 10), which measures the spread of all the data. The answer 7 subtracts the first quartile from the median, and 25 is the median."
      }
    ]
  },
  "Teaching Mathematics": {
    "icon": "🧮",
    "concepts": [
      {
        "title": "The CRA Instructional Sequence",
        "body": "Concrete-Representational-Abstract instruction moves from manipulating physical objects, to drawings and diagrams that mirror the objects, to symbols alone, and the representational stage must not be skipped. CRA has strong evidence for students with mathematics difficulties, and the cue that a class is ready to advance is accuracy plus explanation at the current stage, not elapsed time. Exam items typically describe a class succeeding at one stage and ask what comes next."
      },
      {
        "title": "Manipulatives and Representations",
        "body": "Match the tool to the mathematical structure: base-ten blocks for place value and regrouping, fraction bars and area models for equivalence and fraction operations, number lines for magnitude, integers, and fractions-as-numbers, and two-color counters for operations with signed numbers. Manipulatives are bridges, not ends in themselves: instruction must explicitly link the action on the tool to the written notation, or transfer to symbolic work fails."
      },
      {
        "title": "Error and Misconception Analysis",
        "body": "Systematic errors signal misconceptions, not carelessness: adding numerators and denominators (1/4 + 2/4 = 3/8) is whole-number thinking applied to fractions; 'multiplication always makes bigger' and 'the longer decimal is larger' are overgeneralizations from whole numbers; always subtracting the smaller digit from the larger is a buggy algorithm. The effective response confronts the misconception with a model that makes the contradiction visible, rather than restating the rule."
      },
      {
        "title": "Problem-Solving Instruction",
        "body": "Schema-based instruction teaches students to identify a problem's underlying structure (compare, combine/total, equal groups) and represent it with a diagram before computing, and it carries strong support in the IES practice guide on mathematical problem solving. Keyword strategies ('altogether means add') are explicitly cautioned against because keywords routinely mislead and train students to skip the situation. Polya's phases (understand, plan, solve, look back) frame instruction, with 'look back' including a reasonableness check."
      },
      {
        "title": "Conceptual Understanding and Procedural Fluency",
        "body": "The National Research Council's Adding It Up and NCTM describe conceptual understanding and procedural fluency as interwoven strands: procedures without meaning are brittle and do not transfer, while concepts without fluency stall problem solving. A student who executes long division accurately but cannot estimate or explain needs the algorithm connected to place-value models such as partial quotients, not more repetitions of the same procedure. Timed drill is appropriate only after efficient strategies are in place."
      },
      {
        "title": "Discourse, Practices, and Developmental Progressions",
        "body": "The Standards for Mathematical Practice emphasize sense-making, perseverance, constructing arguments, and modeling; teachers cultivate them through high-cognitive-demand tasks, productive struggle, and talk moves such as revoicing, asking for agreement or disagreement, and wait time. Early addition follows a documented progression from counting all, to counting on from the larger addend, to derived facts, to fluency, and instruction should target the next strategy in the sequence. Student work and error patterns serve as formative data for choosing the next instructional move."
      }
    ],
    "practice": [
      {
        "s": "MATH",
        "d": "Teaching Mathematics",
        "q": "A fourth grader consistently writes 1/4 + 2/4 = 3/8. Which misconception most likely explains this error?",
        "a": [
          "The student cannot generate equivalent fractions and is renaming fourths as eighths",
          "The student does not understand how to find a common denominator before adding",
          "The student is treating numerators and denominators as separate whole numbers and adding both",
          "The student is applying the fraction multiplication procedure to an addition problem"
        ],
        "c": 2,
        "r": "Adding both the numerators (1 + 2 = 3) and the denominators (4 + 4 = 8) reflects whole-number thinking, in which the student operates on the parts of a fraction as two independent whole numbers; this is one of the most heavily documented fraction misconceptions. The common-denominator distractor fails because the addends already share a denominator, so no conversion was required. Area models or fraction bars showing that fourths combined with fourths remain fourths directly confront the error."
      },
      {
        "s": "MATH",
        "d": "Teaching Mathematics",
        "q": "A second-grade teacher has students model two-digit subtraction with regrouping using base-ten blocks, and most students are now accurate and can explain their trades. Following the concrete-representational-abstract (CRA) sequence, what should the teacher do next?",
        "a": [
          "Have students solve problems by drawing sketches that mirror the base-ten blocks",
          "Introduce the standard written algorithm and provide guided practice with it",
          "Assign timed worksheets to build fluency with the written subtraction procedure",
          "Re-teach the same regrouping lessons using a different physical manipulative"
        ],
        "c": 0,
        "r": "In the CRA sequence, the representational (semi-concrete) stage bridges concrete manipulation and abstract symbols, so students who have mastered the blocks should next solve problems with drawings that mirror the block work. Moving straight to the standard algorithm, the strongest distractor, skips the representational stage and is associated with procedure-without-understanding errors; the research support for CRA with students who have mathematics difficulties depends on progressing through all three stages."
      },
      {
        "s": "MATH",
        "d": "Teaching Mathematics",
        "q": "While solving word problems, several sixth graders immediately ask, 'Is this an adding or a multiplying problem?' without reading carefully. Which teacher response best develops their problem-solving ability?",
        "a": [
          "Post an anchor chart linking keywords such as 'altogether' and 'in each' to specific operations",
          "Model the solution to the first problem aloud so students can imitate the steps on the rest",
          "Assign one-step problems first and delay multi-step problems until accuracy improves",
          "Have students diagram each situation and explain how the quantities relate before computing"
        ],
        "c": 3,
        "r": "Schema-based instruction, supported by the IES practice guide on mathematical problem solving, teaches students to analyze the underlying problem structure and represent the quantity relationships before selecting an operation. The keyword chart is the strongest distractor: keyword strategies are explicitly cautioned against in the research because words like 'altogether' do not reliably signal a single operation, and they reinforce the very habit of bypassing the problem's meaning."
      },
      {
        "s": "MATH",
        "d": "Teaching Mathematics",
        "q": "Fifth graders in an ICT classroom execute the long division algorithm accurately but cannot explain why it works or judge whether their quotients are reasonable. Which instructional move best addresses this profile?",
        "a": [
          "Increase the volume of mixed long-division practice to strengthen retention of the steps",
          "Connect the algorithm to place-value reasoning using partial quotients and base-ten models",
          "Build automaticity with multiplication facts so the algorithm runs more smoothly",
          "Proceed to decimal division because computational accuracy shows the standard is met"
        ],
        "c": 1,
        "r": "These students show procedural fluency without conceptual understanding, so instruction should connect the symbolic steps to place-value reasoning, for example through partial quotients and base-ten representations, paired with estimation to judge reasonableness. More practice of the same procedure, the strongest distractor, strengthens what students already do well while leaving the explanatory gap untouched; the National Research Council and NCTM describe the two strands as interwoven and developed together."
      }
    ]
  }
};

const CR_PROMPTS = [
  {
    "id": "cr-math",
    "title": "Analyzing a Student's Subtraction Error Pattern",
    "scenario": "Mr. Okafor, a third-grade teacher, collected the following work during independent practice on multidigit subtraction. His student Darnell completed all six problems using the standard vertical algorithm, finishing quickly and confidently. Review the two labeled exhibits below, then complete the task that follows.\n\nExhibit 1: Darnell's Work Sample (transcribed). No regrouping marks, cross-outs, or erasures appear anywhere on the paper.\nProblem 1: 75 - 31. Darnell's answer: 44. (Correct answer: 44.)\nProblem 2: 52 - 38. Darnell's answer: 26. (Correct answer: 14.)\nProblem 3: 73 - 27. Darnell's answer: 54. (Correct answer: 46.)\nProblem 4: 81 - 46. Darnell's answer: 45. (Correct answer: 35.)\nProblem 5: 60 - 24. Darnell's answer: 44. (Correct answer: 36.)\nProblem 6: 425 - 261. Darnell's answer: 244. (Correct answer: 164.)\n\nExhibit 2: Conference Notes. When Mr. Okafor asked Darnell to explain Problem 2, Darnell said: \"First I did the ones. You can't take 8 from 2, so you take the 2 from the 8, and that's 6. Then 5 take away 3 is 2. So it's 26.\" When asked whether 26 seemed like a reasonable answer, Darnell shrugged and said, \"That's what the numbers say.\" Earlier in the week, on a separate place-value task, Darnell had accurately represented two-digit numbers with base-ten blocks and correctly answered questions such as \"How many tens are in 52?\"",
    "task": "Use the information in the exhibits to write a response of approximately 400 to 600 words in which you: identify the specific mathematical misconception or error pattern evident in Darnell's work; analyze Darnell's mathematical thinking, including what he does understand as well as what he misunderstands, citing specific problems and statements from the exhibits; and describe ONE research-based instructional approach Mr. Okafor could use to remediate the misconception, explaining why it would be effective for this student. The final version of your response should conform to the conventions of edited American English.",
    "rubric": [
      {
        "criterion": "Completeness",
        "high": "The response fully accomplishes every element of the assignment: it names the specific misconception, analyzes the student's thinking including both what he understands and what he misunderstands, cites specific problems and statements from both exhibits, and describes a research-based remediation approach in implementable detail with a clear explanation of why it would work for this student.",
        "mid": "The response addresses most elements of the assignment, but at least one element is underdeveloped: it may describe the error only procedurally without naming the underlying misconception, analyze only what the student does wrong without crediting partial understandings, cite few specifics from the work sample, or describe the instructional approach in general terms only.",
        "low": "The response fails to accomplish one or more major elements of the assignment: it does not identify the error pattern, offers no real analysis of the student's thinking, or omits an instructional approach."
      },
      {
        "criterion": "Accuracy",
        "high": "The mathematics throughout the response is correct: the response accurately identifies the smaller-from-larger regrouping error, correctly explains how each incorrect answer follows from it and why Problem 1 is nonetheless correct, accurately characterizes the place-value understanding the student lacks, and describes an instructional approach (for example, a concrete-representational-abstract sequence with base-ten models explicitly linked to the written algorithm) that is mathematically and pedagogically sound.",
        "mid": "The response is generally accurate but contains minor mathematical or interpretive errors: it may identify the bug correctly but misexplain one problem, describe the regrouping process imprecisely, or propose a sound approach that includes a small inaccuracy in its worked examples.",
        "low": "The response contains significant mathematical errors or misidentifies the misconception, for example attributing the errors to weak subtraction facts, carelessness, or fact-family confusion, or it proposes remediation that would not address the actual error, such as additional timed drill on the same algorithm."
      },
      {
        "criterion": "Depth of Support",
        "high": "The analysis is anchored in specific evidence: it traces the error rule through multiple cited problems, uses the student's own quoted explanation, explains why the bug is masked on items that require no regrouping, and grounds the recommended approach in research on systematic error analysis, conceptual-procedural connections, or the concrete-representational-abstract sequence, with reasoning specific to this student's demonstrated strengths.",
        "mid": "Support is present but partial: the response cites one or two problems without tracing the pattern across the work sample, mentions the conference notes without analyzing them, or invokes research labels without connecting them to the student's specific error and strengths.",
        "low": "Support is minimal or absent: claims about the student's thinking are asserted without reference to the work sample or conference notes, or the instructional recommendation is generic and unconnected to the evidence."
      }
    ],
    "exemplar": "Darnell's work shows the well-documented smaller-from-larger subtraction bug: in every column, he subtracts whichever digit is smaller from whichever digit is larger, regardless of whether that digit belongs to the minuend or the subtrahend. Every answer on the paper follows from this single rule. In Problem 2 (52 - 38), he computed 8 - 2 = 6 in the ones column and 5 - 3 = 2 in the tens column to get 26, exactly as he narrated: \"You can't take 8 from 2, so you take the 2 from the 8.\" The same rule generates 54 on Problem 3 (ones: 7 - 3 = 4; tens: 7 - 2 = 5), 45 on Problem 4, 44 on Problem 5, and 244 on Problem 6, where he reversed only the tens column (6 - 2 = 4), the only column requiring a regroup. Critically, Problem 1 (75 - 31 = 44) is correct, because the bug produces right answers whenever no regrouping is required; that intermittent success masks the error, and the absence of any regrouping marks confirms Darnell never trades across places.\n\nA fair analysis credits what Darnell controls: all thirteen single-digit column subtractions are accurate under his rule, places are aligned, and he works right to left, so fact fluency is not the problem. The earlier task in Exhibit 2 shows he can represent two-digit numbers with base-ten blocks and identify the tens in 52. What he misunderstands is conceptual: he treats multidigit subtraction as a stack of independent single-digit problems rather than the removal of one quantity from another. Because he does not conceive of 52 as a whole that can be renamed as 4 tens and 12 ones, the constraint \"you can't take 8 from 2\" leaves him only one move, reversing the digits. His reply, \"That's what the numbers say,\" shows he is not estimating: 52 - 38 must land near 50 - 40 = 12, so 26 should have raised an alarm. His place-value knowledge with blocks is real but disconnected from his written algorithm: a buggy algorithm built on rules without conceptual referents.\n\nI would remediate with a concrete-representational-abstract (CRA) sequence that explicitly links regrouping actions to each mark in the written record. At the concrete stage, Darnell builds 52 on a place-value mat with 5 tens and 2 ones and tries to remove 8 ones. The blocks make the impasse physical, and the resolution is a trade, not a reversal: exchange 1 ten for 10 ones, leaving 4 tens and 12 ones, then remove 8 ones and 3 tens to reveal 14. He records each algorithm step at the moment he performs it with the blocks, so the crossed-out 5, the small 4, and the 12 each acquire a concrete meaning. At the representational stage he repeats the process with quick place-value sketches; at the abstract stage he uses notation alone. Two design features are essential: every problem begins with an estimate to install the missing self-monitoring, and practice sets mix regrouping and non-regrouping items so he must decide whether to trade rather than run a fixed routine.\n\nThis approach is effective because research on systematic computational errors shows such bugs persist until the underlying place-value concept is taught explicitly, and explicit CRA instruction has strong empirical support for connecting conceptual and procedural knowledge. It also leverages a documented strength, Darnell's success with base-ten blocks, and verifies durable transfer through brief weekly probes of mixed subtraction problems."
  }
];

// ═══════════════════════════════════════════════════════════════
// ENGINE · Generic. Below this divider should be portable verbatim
// across exam apps. References SUBTESTS / WELCOME / PRETEST / POSTTEST /
// MODULES / CR_PROMPTS from the EXAM CONTENT block above.
// ═══════════════════════════════════════════════════════════════

const calcScores = (questions, answers) => {
  const domainData = {};
  questions.forEach((q, i) => {
    if (!domainData[q.d]) domainData[q.d] = { subtest:q.s, correct:0, total:0 };
    domainData[q.d].total++;
    if (answers[i] === q.c) domainData[q.d].correct++;
  });
  const subtestData = {};
  Object.entries(domainData).forEach(([d, data]) => {
    if (!subtestData[data.subtest]) subtestData[data.subtest] = { correct:0, total:0 };
    subtestData[data.subtest].correct += data.correct;
    subtestData[data.subtest].total += data.total;
  });
  return { domains: domainData, subtests: subtestData };
};

const pct = (c, t) => t === 0 ? 0 : Math.round((c / t) * 100);

const shuffle = (arr) => {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

const buildQuizPool = () => {
  const pool = {};
  PRETEST.forEach(q => { (pool[q.d] = pool[q.d] || []).push(q); });
  POSTTEST.forEach(q => { (pool[q.d] = pool[q.d] || []).push(q); });
  Object.entries(MODULES).forEach(([d, mod]) => {
    const subtest = (PRETEST.find(q => q.d === d) || POSTTEST.find(q => q.d === d) || {}).s || Object.keys(SUBTESTS)[0];
    (mod.practice || []).forEach(p => { (pool[d] = pool[d] || []).push({ ...p, s: subtest, d }); });
    (PRACTICE_BANK[d] || []).forEach(p => { (pool[d] = pool[d] || []).push({ ...p, s: subtest, d }); });
  });
  return pool;
};

// ─── ERROR ANALYSIS + READINESS ENGINE ─────────────────────
// Stable question ids: questions have no id field, so we tag every question
// object at module load. Pool copies ({...p}) carry the tag along.
const QUESTION_INDEX = {};
PRETEST.forEach((q, i) => { q._id = `pre-${i}`; QUESTION_INDEX[q._id] = q; });
POSTTEST.forEach((q, i) => { q._id = `post-${i}`; QUESTION_INDEX[q._id] = q; });
Object.entries(MODULES).forEach(([d, mod]) => (mod.practice || []).forEach((p, i) => { p._id = `mod-${d}-${i}`; QUESTION_INDEX[p._id] = p; }));
// Practice-bank items carry their domain and exam part so the My Misses bank can show them.
Object.entries(PRACTICE_BANK).forEach(([d, items]) => items.forEach((p, i) => { p._id = `bank-${d}-${i}`; p.d = d; p.s = Object.keys(SUBTESTS)[0]; QUESTION_INDEX[p._id] = p; }));

// domain → subtest (exam part) map, derived from question metadata
const DOMAIN_SUBTEST = {};
[...PRETEST, ...POSTTEST].forEach(q => { DOMAIN_SUBTEST[q.d] = q.s; });
Object.entries(MODULES).forEach(([d, mod]) => { (mod.practice || []).forEach(p => { if (!DOMAIN_SUBTEST[d] && p.s) DOMAIN_SUBTEST[d] = p.s; }); });

const HIST_CAP = 200;   // per-domain answer-event history cap
const ATTEMPT_CAP = 50; // scored-attempt history cap

// Folds a batch of answer events into domainHistory (chronological 0/1 per
// domain, for accuracy + early-vs-recent trend) and the missBank
// ({ id, domain, missCount, correctStreak, lastMissed, retired }).
// A question retires from the bank only after TWO consecutive correct
// answers in Review Misses mode; a miss anywhere reactivates it.
const applyAnswerEvents = (domainHistory, missBank, events, inReview = false) => {
  const dh = { ...domainHistory }; const mb = { ...missBank };
  events.forEach(({ q, correct }) => {
    dh[q.d] = [...(dh[q.d] || []), correct ? 1 : 0].slice(-HIST_CAP);
    const id = q._id; if (!id) return;
    if (!correct) {
      const e = mb[id] || { id, domain: q.d, missCount: 0, correctStreak: 0, lastMissed: null, retired: false };
      mb[id] = { ...e, missCount: e.missCount + 1, correctStreak: 0, retired: false, lastMissed: new Date().toISOString() };
    } else if (inReview && mb[id] && !mb[id].retired) {
      const streak = mb[id].correctStreak + 1;
      mb[id] = { ...mb[id], correctStreak: streak, retired: streak >= 2 };
    }
  });
  return { domainHistory: dh, missBank: mb };
};

// {domainKey: pct} breakdown for a scored set (telemetry contract: byDomain)
const byDomainPct = (questions, answers) => {
  const acc = {};
  questions.forEach((q, i) => { (acc[q.d] = acc[q.d] || { c: 0, t: 0 }).t++; if (answers[i] === q.c) acc[q.d].c++; });
  return Object.fromEntries(Object.entries(acc).map(([d, v]) => [d, pct(v.c, v.t)]));
};
const bySubtestPct = (questions, answers) => {
  const acc = {};
  questions.forEach((q, i) => { (acc[q.s] = acc[q.s] || { c: 0, t: 0 }).t++; if (answers[i] === q.c) acc[q.s].c++; });
  return Object.fromEntries(Object.entries(acc).map(([k, v]) => [k, pct(v.c, v.t)]));
};

// ── Readiness projection ──
// NYSTCE scaled scores run 400–600; each CST part passes at 520 (see the
// app's testFacts copy). This app has no scaled-score engine, so we project
// linearly from percent-correct, anchored so 70% ≈ 520:
//   scaled = 400 + (pct / 70) × 120, capped at 600.
// The projected pct is a recency-weighted mean of the last five scored
// attempts (weights 1..5, most recent heaviest) — recent practice counts
// most, older attempts fade.
const PASS_SCALED = 520, SCALE_MIN = 400, SCALE_MAX = 600, ANCHOR_PCT = 70;
const pctToScaled = (p) => Math.max(SCALE_MIN, Math.min(SCALE_MAX, Math.round(400 + (p / ANCHOR_PCT) * 120)));
const projectPct = (pcts) => {
  const last = pcts.slice(-5);
  if (last.length === 0) return null;
  let num = 0, den = 0;
  last.forEach((p, i) => { const w = i + 1; num += p * w; den += w; });
  return Math.round(num / den);
};
// Verdict bands on the percent scale around the 70% pass anchor (±5%):
// Ready ≥75, Borderline 65–74, Keep building <65.
const verdictFor = (projPct) => projPct >= ANCHOR_PCT + 5 ? 'Ready' : projPct >= ANCHOR_PCT - 5 ? 'Borderline' : 'Keep building';

const INITIAL_STATE = {
  phase:'welcome', qIndex:0, answers:{}, pretestScores:null, theme:'light',
  completedModules:[], activeModule:null, modPhase:'content', modPQIndex:0, modPAnswers:{},
  conceptProgress:{}, moduleScores:{}, quizHistory:[], crScored:{},
  postAnswers:{}, postScores:null,
  fcDomain:null, fcOrder:[], fcPos:0, fcFlipped:false, fcKnown:[],
  quizDomain:null, quizLen:10, quizQs:null, quizIdx:0, quizAnswers:{},
  crPromptId: (typeof CR_PROMPTS !== 'undefined' && CR_PROMPTS.length > 0) ? CR_PROMPTS[0].id : null, crView:'prompt', crSelfScore:{},
  attempts:[], domainHistory:{}, missBank:{},
};


// ─── PRIMITIVES ────────────────────────────────────────────
const Cap = ({ children, color = T.muted, mb = 0 }) => (
  <div style={{ ...baseStyles.capSm, color, marginBottom: mb }}>{children}</div>
);
const Pill = ({ children, color = T.orange2, bg }) => (
  <span style={{ fontFamily: T.sans, fontSize: 11, fontWeight: 700, color, background: bg || 'var(--accent-bg)', padding: '3px 11px', borderRadius: 99, textTransform: 'uppercase', letterSpacing: '.06em', display: 'inline-block', whiteSpace: 'nowrap' }}>{children}</span>
);
const Rule = ({ thick = 1, color = T.hairline, my = 0 }) => (
  <div style={{ height: thick, background: color, marginTop: my, marginBottom: my }} />
);
const Card = ({ children, style = {}, className = '' }) => (
  <div className={className} style={{ background: T.glass, backdropFilter: 'blur(14px)', WebkitBackdropFilter: 'blur(14px)', border: `1px solid ${T.hairline}`, borderRadius: 18, padding: 24, boxShadow: T.shadow, ...style }}>{children}</div>
);
const ProgressRow = ({ value, label, color = T.orange }) => (
  <div style={{ marginBottom: 14 }}>
    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6, fontFamily: T.sans, fontSize: 13 }}>
      <span style={{ color: T.muted }}>{label}</span>
      <span style={{ color, fontWeight: 700, fontFeatureSettings: "'tnum' 1" }}>{value}%</span>
    </div>
    <div role="progressbar" aria-valuenow={value} aria-valuemin={0} aria-valuemax={100} aria-label={typeof label === 'string' ? label : undefined}
      style={{ background: 'var(--border)', borderRadius: 99, height: 8, overflow: 'hidden' }}>
      <div style={{ width: `${value}%`, height: '100%', background: color, borderRadius: 99, transition: 'width 0.6s ease' }} />
    </div>
  </div>
);
const Btn = ({ children, onClick, variant = 'primary', disabled = false, style = {} }) => {
  const base = { padding: '13px 26px', fontFamily: T.sans, fontSize: 14, fontWeight: 700, letterSpacing: 0, textTransform: 'none', border: 'none', borderRadius: 99, cursor: disabled ? 'default' : 'pointer', transition: 'transform .2s, box-shadow .2s, filter .2s', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 8, textDecoration: 'none' };
  const variants = {
    primary: { background: disabled ? T.muted : 'var(--text)', color: 'var(--bg)', boxShadow: disabled ? 'none' : '0 4px 18px rgba(36,26,16,.18)' },
    ghost: { background: 'transparent', color: T.ink, border: `1.5px solid ${T.hairline}` },
    accent: { background: disabled ? T.muted : 'var(--accent)', color: '#fff', boxShadow: disabled ? 'none' : '0 4px 18px rgba(194,83,31,.28)' },
  };
  return <button onClick={disabled ? undefined : onClick} disabled={disabled} className={disabled ? '' : 'btn-cta'} style={{ ...base, ...variants[variant], ...style }}>{children}</button>;
};
const Page = ({ children, narrow = false }) => (
  <div style={{ maxWidth: narrow ? 880 : 1120, margin: '0 auto', padding: '32px clamp(16px, 5vw, 40px) 96px', position: 'relative', zIndex: 1 }}>{children}</div>
);

// Concept-type accents — BCBA's 4-type card system, recolored to the CST warm
// palette. Cycled across a module's concepts via (conceptIdx % length).
const CST_CONCEPT_TYPES = [
  { label:'Core Concept',         icon:'📖', color:'#a14a1f', bg:'#fdf8e9', border:'#e3c9a8' },
  { label:'Key Principles',       icon:'⚙️',  color:'#3d6b3d', bg:'#dde9d8', border:'#b6cdb0' },
  { label:'Critical Distinction', icon:'⚠️', color:'#8a5a1f', bg:'#f6ecd2', border:'#dcc290' },
  { label:'Exam Strategy',        icon:'💡', color:'#6f3047', bg:'#f0e0e6', border:'#d3aebb' },
];

// Tap-to-flip key-term card (ported from BCBA, recolored to the warm palette).
function KeyTermCard({ term, def, color, bg, border }) {
  const [flipped, setFlipped] = useState(false);
  return (
    <div className="kt-card" onClick={() => setFlipped(f => !f)}
      style={{ cursor:'pointer', minHeight:74, perspective:800, userSelect:'none' }}>
      <div style={{ position:'relative', width:'100%', minHeight:74, transformStyle:'preserve-3d',
        transition:'transform .45s cubic-bezier(.4,0,.2,1)',
        transform: flipped ? 'rotateY(180deg)' : 'rotateY(0deg)' }}>
        <div style={{ position:'absolute', inset:0, backfaceVisibility:'hidden', WebkitBackfaceVisibility:'hidden',
          background:bg, border:`1.5px solid ${border}`, borderRadius:10,
          display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', padding:'8px 12px', minHeight:74 }}>
          <span style={{ ...baseStyles.cap, fontSize:8, color, letterSpacing:'.12em', marginBottom:5, opacity:.65 }}>tap to define</span>
          <span style={{ fontFamily:T.serif, fontSize:14, fontWeight:700, color, textAlign:'center', lineHeight:1.3 }}>{term}</span>
        </div>
        <div style={{ position:'absolute', inset:0, backfaceVisibility:'hidden', WebkitBackfaceVisibility:'hidden',
          transform:'rotateY(180deg)', background:'var(--surface-solid)', border:`1.5px solid ${border}`, borderRadius:10,
          display:'flex', alignItems:'center', justifyContent:'center', padding:'8px 12px', minHeight:74 }}>
          <span style={{ fontFamily:T.serif, fontSize:12.5, color:T.ink, textAlign:'center', lineHeight:1.5 }}>{def}</span>
        </div>
      </div>
    </div>
  );
}

// Arrow-key focus movement for role="radiogroup" option lists (roving tabindex).
const radioGroupKeys = (e) => {
  if (!['ArrowDown', 'ArrowRight', 'ArrowUp', 'ArrowLeft'].includes(e.key)) return;
  const radios = Array.from(e.currentTarget.querySelectorAll('[role="radio"]:not(:disabled)'));
  if (radios.length === 0) return;
  const idx = radios.indexOf(document.activeElement);
  const delta = (e.key === 'ArrowDown' || e.key === 'ArrowRight') ? 1 : -1;
  radios[(Math.max(idx, 0) + delta + radios.length) % radios.length].focus();
  e.preventDefault();
};

// Media queries can't live in inline styles — the few responsive layout
// rules go in this one global stylesheet instead.
const GlobalStyles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
    :root {
      --bg-base:#f4ecd9; --bg:var(--bg-base);
      --surface:rgba(255,251,242,0.82); --surface-2:rgba(255,251,242,0.55); --surface-solid:#fffdf6;
      --text:#241a10; --muted:#6e6353; --border:#e6d8bf;
      --accent:#c2531f; --accent-2:#a14a1f; --accent-bg:#f6e2cf;
      --green:#5a7a52; --green-bg:#e6eddd; --green-border:rgba(90,122,82,.4);
      --red:#a8453a; --red-bg:#f4ddd6; --red-border:rgba(168,69,58,.4);
      --gold:#b18432; --berry:#6f3047; --sage:#5a7a52;
      --shadow:0 4px 24px rgba(36,26,16,0.08);
    }
    :root[data-theme="dark"] {
      --bg-base:#1c150e;
      --surface:rgba(255,246,232,0.06); --surface-2:rgba(255,246,232,0.04); --surface-solid:#2a2017;
      --text:#f3ece0; --muted:#c7b69a; --border:rgba(255,246,232,0.12);
      --accent:#e07a3f; --accent-2:#e0a071; --accent-bg:rgba(224,122,63,.16);
      --green:#a8c8a0; --green-bg:rgba(168,200,160,.14); --green-border:rgba(168,200,160,.4);
      --red:#e0928a; --red-bg:rgba(224,146,138,.14); --red-border:rgba(224,146,138,.4);
      --gold:#d8a754; --berry:#b07088; --sage:#a8c8a0;
      --shadow:0 6px 28px rgba(0,0,0,0.5);
    }
    html, body {
      margin:0; color:var(--text);
      font-family:'Plus Jakarta Sans',system-ui,-apple-system,'Segoe UI',sans-serif;
      -webkit-font-smoothing:antialiased; -moz-osx-font-smoothing:grayscale;
      background:
        radial-gradient(ellipse 80% 50% at 50% 0%, rgba(194,83,31,.12), transparent 70%),
        radial-gradient(ellipse 60% 50% at 100% 30%, rgba(177,132,50,.12), transparent 70%),
        radial-gradient(ellipse 60% 50% at 0% 100%, rgba(111,48,71,.10), transparent 70%),
        var(--bg-base);
      background-attachment:fixed;
      transition:background .3s ease, color .3s ease;
    }
    :root[data-theme="dark"] html, :root[data-theme="dark"] body {
      background:
        radial-gradient(ellipse 80% 50% at 50% 0%, rgba(224,122,63,.10), transparent 70%),
        radial-gradient(ellipse 60% 50% at 100% 30%, rgba(216,167,84,.08), transparent 70%),
        radial-gradient(ellipse 60% 50% at 0% 100%, rgba(176,112,136,.08), transparent 70%),
        var(--bg-base);
    }
    .ol-split { display: grid; grid-template-columns: 1fr 1px 1fr; }
    .ol-grid2 { display: grid; grid-template-columns: 1fr 1fr; gap: 0; }
    @media (max-width: 760px) {
      .ol-split { grid-template-columns: 1fr; }
      .ol-split .ol-vrule { display: none; }
      .ol-grid2 { grid-template-columns: 1fr; }
    }
    @keyframes conceptIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
    .concept-in { animation: conceptIn .32s ease forwards; }
    .kt-card:hover { filter: brightness(.97); }
    @keyframes fadeUp { from { opacity:0; transform:translateY(14px); } to { opacity:1; transform:translateY(0); } }
    .fade-up { animation: fadeUp .5s cubic-bezier(.2,.7,.2,1) both; }
    .fade-up-1{animation-delay:.05s}.fade-up-2{animation-delay:.13s}.fade-up-3{animation-delay:.21s}
    .fade-up-4{animation-delay:.29s}.fade-up-5{animation-delay:.37s}.fade-up-6{animation-delay:.45s}
    .lift { transition: transform .25s cubic-bezier(.2,.7,.2,1), box-shadow .25s, border-color .25s; }
    .lift:hover { transform: translateY(-3px); box-shadow: 0 10px 30px rgba(36,26,16,.13); }
    .btn-cta { } .btn-cta:hover { transform: translateY(-1px); filter: brightness(1.03); }
    .cta-arrow { display:inline-block; transition: transform .25s cubic-bezier(.2,.7,.2,1); }
    .btn-cta:hover .cta-arrow { transform: translateX(4px); }
    @keyframes orbDrift { 0%,100%{transform:translate(0,0);} 50%{transform:translate(8px,-12px);} }
    .welcome-orb { position:absolute; border-radius:50%; filter:blur(60px); pointer-events:none; z-index:0; animation:orbDrift 15s ease-in-out infinite; }
    @keyframes shimmer { 0%,100%{background-position:0% 50%;} 50%{background-position:100% 50%;} }
    .greeting-accent { background:linear-gradient(90deg,var(--accent) 0%,var(--berry) 50%,var(--gold) 100%); background-size:200% 100%; -webkit-background-clip:text; background-clip:text; -webkit-text-fill-color:transparent; animation:shimmer 8s ease-in-out infinite; }
    @media (prefers-reduced-motion: reduce) {
      .fade-up,.welcome-orb,.greeting-accent,.concept-in { animation:none !important; }
      .fade-up { opacity:1 !important; transform:none !important; }
      .lift,.btn-cta,.cta-arrow { transition:none !important; }
    }
  `}</style>
);

// ─── ONE LOVE BRAND ────────────────────────────────────────
const OneLoveLogo = ({ height = 26, dark = true }) => {
  const inkColor = dark ? '#f6efe0' : 'var(--text)';
  const heartColor = dark ? '#e07a3f' : '#c2531f';
  return (
    <svg height={height} viewBox="0 0 380 80" xmlns="http://www.w3.org/2000/svg" aria-label="One Love" style={{ display: 'block' }}>
      <text x="170" y="60" textAnchor="end" fontFamily={T.serif} fontWeight="900" fontSize="54" letterSpacing="-1.2" fill={inkColor}>One</text>
      <g transform="translate(190, 35)">
        <path d="M 10 4 C 10 -2, 4 -6, 0 -2 C -4 -6, -10 -2, -10 4 C -10 11, 0 17, 0 17 C 0 17, 10 11, 10 4 Z" fill={heartColor}/>
      </g>
      <text x="208" y="60" fontFamily={T.serif} fontWeight="900" fontStyle="italic" fontSize="54" letterSpacing="-1.2" fill={inkColor}>Love</text>
    </svg>
  );
};

const OneLoveFooter = () => (
  <footer style={{ borderTop: `1px solid ${T.hairline}`, background: 'var(--surface-2)', padding: '22px 24px 30px', marginTop: 40 }}>
    <div style={{ maxWidth: 720, margin: '0 auto', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10, textAlign: 'center' }}>
      <OneLoveLogo height={22} dark={false}/>
      <div style={{ ...baseStyles.cap, fontSize: 9, color: T.muted }}>Behavior Analysts, PLLC</div>
      <p style={{ fontFamily: T.sans, fontSize: 11, lineHeight: 1.55, color: T.muted, margin: 0, maxWidth: 640 }}>
        OneLove Behavior Analysts, PLLC is not affiliated with, endorsed by, or sponsored by the New York State Education Department or the Evaluation Systems group of Pearson. NYSTCE® and CST® are registered marks of their respective owners. This practice tool is provided for educational purposes only and does not guarantee passage of any New York State teacher certification examination.
      </p>
    </div>
  </footer>
);

// Page chrome. Lives at module scope — defining this inside App() made it a
// new component type every render, remounting the whole subtree on each
// state change (scroll/focus loss).
const Shell = ({ nav, children }) => (
  <div style={{ minHeight: '100vh', color: 'var(--text)', display: 'flex', flexDirection: 'column' }}>
    <GlobalStyles />
    {nav}
    <div style={{ flex: 1 }}>{children}</div>
    <OneLoveFooter/>
  </div>
);

// ─── NAVBAR ────────────────────────────────────────────────
const NAV_ITEMS = [
  { id: 'welcome',    label: 'Home',     always: true },
  { id: 'flashcards', label: 'Cards',    always: true },
  { id: 'quiz',       label: 'Quiz',     always: true },
  { id: 'pretest',    label: 'Pretest',  always: true },
  { id: 'cresponse',  label: 'Constructed Response', always: true },
  { id: 'progress',   label: 'My Progress', always: true },
  { id: 'results',    label: 'Results',  needs: 'pretestScores' },
  { id: 'modules',    label: 'Study',    always: true },
  { id: 'posttest',   label: 'Post-Test',needs: 'pretestScores' },
  { id: 'comparison', label: 'Report',   needs: 'postScores' },
];
const NavBar = ({ st, onNav, onReset, onConfirmReset, onCancelReset, onToggleTheme }) => {
  const active = st.phase === 'module' ? 'modules'
    : (st.phase === 'quizPicker' || st.phase === 'quizRun' || st.phase === 'quizDone') ? 'quiz'
    : st.phase;
  return (
    <div style={{ background: '#241a10', position: 'sticky', top: 0, zIndex: 200, boxShadow: '0 2px 14px rgba(36,26,16,0.22)' }}>
      <div style={{ maxWidth: 1120, margin: '0 auto', padding: '9px clamp(12px, 4vw, 40px) 7px', borderBottom: '1px solid rgba(246,239,224,0.10)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <button onClick={() => onNav('welcome')} style={{ background: 'none', border: 'none', padding: 0, cursor: 'pointer' }} aria-label="Home">
          <OneLoveLogo height={22} dark={true}/>
        </button>
      </div>
      <div style={{ maxWidth: 1120, margin: '0 auto', padding: '7px clamp(12px, 4vw, 40px) 9px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16 }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 4, flex: 1 }}>
          {NAV_ITEMS.map(item => {
            const avail = item.always || !!st[item.needs];
            const isActive = active === item.id;
            return (
              <button key={item.id} onClick={() => avail && onNav(item.id)} disabled={!avail}
                style={{ fontFamily: T.sans, fontSize: 11, fontWeight: 700, color: isActive ? '#241a10' : (avail ? '#f0e7d6' : 'rgba(240,231,214,0.4)'), padding: '5px 11px', borderRadius: 99, background: isActive ? '#f6efe0' : 'transparent', border: 'none', cursor: avail ? 'pointer' : 'default', whiteSpace: 'nowrap', transition: 'all .2s' }}>
                {item.label}
              </button>
            );
          })}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0 }}>
          <button onClick={onToggleTheme} title={st.theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            aria-label={st.theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            style={{ padding: '4px 9px', borderRadius: 99, border: '1px solid rgba(246,239,224,0.2)', background: 'transparent', color: '#f0e7d6', cursor: 'pointer', fontSize: 13, lineHeight: 1 }}>
            {st.theme === 'dark' ? '☀️' : '🌙'}
          </button>
          {!st.confirmReset
            ? <button onClick={onReset} style={{ fontFamily: T.sans, fontSize: 10, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '.08em', color: '#e0928a', background: 'none', border: 'none', cursor: 'pointer' }}>Reset</button>
            : <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <span style={{ fontFamily: T.sans, fontSize: 9, color: '#c7b69a' }}>Start over?</span>
                <button onClick={onConfirmReset} style={{ fontFamily: T.sans, fontSize: 9, fontWeight: 700, color: '#fff', background: '#a8453a', padding: '3px 8px', borderRadius: 6, border: 'none', cursor: 'pointer' }}>Yes</button>
                <button onClick={onCancelReset} style={{ fontFamily: T.sans, fontSize: 9, color: '#c7b69a', background: 'none', padding: '3px 8px', borderRadius: 6, border: '1px solid rgba(246,239,224,0.25)', cursor: 'pointer' }}>No</button>
              </div>}
        </div>
      </div>
    </div>
  );
};

// ─── WELCOME ───────────────────────────────────────────────
const Welcome = ({ onStart }) => (
  <Page>
    <div className="welcome-orb" style={{ top: -70, right: -50, width: 300, height: 300, background: 'radial-gradient(circle, rgba(194,83,31,.18) 0%, transparent 70%)' }} />
    <div className="welcome-orb" style={{ top: '40%', left: -110, width: 320, height: 320, background: 'radial-gradient(circle, rgba(177,132,50,.16) 0%, transparent 70%)', animationDelay: '-5s' }} />

    {/* Hero */}
    <header className="fade-up fade-up-1" style={{ textAlign: 'center', padding: '20px 0 34px' }}>
      <div style={{ ...baseStyles.cap, fontSize: 11, color: T.muted, marginBottom: 16 }}>{WELCOME.imprint}</div>
      <h1 style={{ fontFamily: T.sans, fontWeight: 800, fontSize: 'clamp(2.4rem, 6vw, 3.8rem)', lineHeight: 1.04, color: T.ink, letterSpacing: '-.03em', margin: '0 0 18px' }}>
        {WELCOME.title.pre} <span className="greeting-accent">{WELCOME.title.italic}</span> {WELCOME.title.post}
      </h1>
      <p style={{ fontFamily: T.sans, fontSize: '1.06rem', color: T.muted, maxWidth: 620, margin: '0 auto 22px', lineHeight: 1.6 }}>{WELCOME.subtitle}</p>
      <div style={{ display: 'flex', gap: 8, justifyContent: 'center', flexWrap: 'wrap' }}>
        {WELCOME.alignment.map(item => <Pill key={item} color={T.orange2}>{item}</Pill>)}
      </div>
    </header>

    {/* Know the Test */}
    {WELCOME.testFacts && (
      <section className="fade-up fade-up-2" style={{ marginTop: 18 }}>
        <div style={{ textAlign: 'center', marginBottom: 16 }}>
          <Cap color={T.orange2} mb={6}>Know the Test</Cap>
          <h2 style={{ fontFamily: T.sans, fontWeight: 800, fontSize: '1.5rem', color: T.ink, letterSpacing: '-.02em', margin: 0 }}>{WELCOME.testFacts.heading}</h2>
        </div>
        <div className="ol-grid2" style={{ gap: 16 }}>
          {WELCOME.testFacts.tables.map((tbl, ti) => (
            <Card key={ti} className="lift" style={{ padding: '18px 20px' }}>
              {tbl.title && <Cap color={T.muted} mb={10}>{tbl.title}</Cap>}
              {tbl.rows.map((row, ri) => (
                <div key={ri} style={{ display: 'flex', justifyContent: 'space-between', gap: 16, padding: '9px 0', borderBottom: ri < tbl.rows.length - 1 ? `1px solid ${T.hairline}` : 'none', fontFamily: T.sans, fontSize: 14, lineHeight: 1.4 }}>
                  <span style={{ color: T.muted }}>{row[0]}</span>
                  <span style={{ color: T.ink, fontWeight: 700, textAlign: 'right', fontFeatureSettings: "'tnum' 1" }}>{row[1]}</span>
                </div>
              ))}
            </Card>
          ))}
        </div>
        {WELCOME.testFacts.note && <p style={{ fontFamily: T.sans, fontSize: 12.5, color: T.muted, lineHeight: 1.6, marginTop: 12, textAlign: 'center' }}>{WELCOME.testFacts.note}</p>}
      </section>
    )}

    {/* Method + Contents */}
    <section className="ol-split fade-up fade-up-3" style={{ padding: '40px 0 0' }}>
      <div style={{ padding: '0 28px' }}>
        <Cap color={T.orange2} mb={6}>The Method</Cap>
        <h2 style={{ fontFamily: T.sans, fontWeight: 800, fontSize: '1.5rem', color: T.ink, letterSpacing: '-.02em', margin: '0 0 18px' }}>How This Works</h2>
        {WELCOME.steps.map(([title, desc], i) => (
          <div key={i} style={{ display: 'grid', gridTemplateColumns: '40px 1fr', gap: 14, marginBottom: 14 }}>
            <div style={{ width: 36, height: 36, borderRadius: '50%', background: 'var(--accent-bg)', color: T.orange2, fontFamily: T.sans, fontWeight: 800, fontSize: 16, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{i + 1}</div>
            <div>
              <h3 style={{ fontFamily: T.sans, fontWeight: 700, fontSize: 16, margin: '4px 0 3px', color: T.ink }}>{title}</h3>
              <p style={{ fontFamily: T.sans, fontSize: 14, color: T.muted, lineHeight: 1.55, margin: 0 }}>{desc}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="ol-vrule" style={{ background: T.hairline, width: 1 }} />
      <div style={{ padding: '0 28px' }}>
        <Cap color={T.orange2} mb={6}>{WELCOME.subareasHeading}</Cap>
        <h2 style={{ fontFamily: T.sans, fontWeight: 800, fontSize: '1.5rem', color: T.ink, letterSpacing: '-.02em', margin: '0 0 18px' }}>Contents</h2>
        {Object.entries(SUBTESTS).map(([k, v]) => (
          <div key={k} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '11px 14px', marginBottom: 8, borderRadius: 12, background: 'var(--surface)', border: `1px solid ${T.hairline}` }}>
            <span style={{ fontFamily: T.sans, fontWeight: 800, fontSize: 13, color: T.orange2, minWidth: 30 }}>{v.roman}</span>
            <span style={{ fontFamily: T.sans, fontSize: 15, fontWeight: 600, color: T.ink, lineHeight: 1.25 }}>{v.label}</span>
          </div>
        ))}
      </div>
    </section>

    {/* CTA */}
    <div className="fade-up fade-up-4" style={{ textAlign: 'center', marginTop: 48 }}>
      <p style={{ fontFamily: T.sans, fontSize: '1.02rem', color: T.muted, marginBottom: 20, lineHeight: 1.5, maxWidth: 480, marginLeft: 'auto', marginRight: 'auto' }}>
        Begin with the diagnostic pretest. The course is sequential.
      </p>
      <Btn onClick={onStart} variant="accent" style={{ padding: '16px 44px', fontSize: 16 }}>Begin the Pretest <span className="cta-arrow">→</span></Btn>
    </div>

    {/* Colophon */}
    <div className="fade-up fade-up-5" style={{ marginTop: 48, paddingTop: 22, borderTop: `1px solid ${T.hairline}`, textAlign: 'center', fontFamily: T.sans, fontSize: 12.5, color: T.muted, lineHeight: 1.6, maxWidth: 560, marginLeft: 'auto', marginRight: 'auto' }}>
      <div style={{ ...baseStyles.cap, fontSize: 10, color: T.ink, marginBottom: 6 }}>Colophon</div>
      {WELCOME.colophon}
    </div>
  </Page>
);

// ─── QUESTION SCREEN ───────────────────────────────────────
const QuestionScreen = ({ questions, answers, qIndex, onAnswer, onNav, onSubmit, phase }) => {
  const q = questions[qIndex];
  const selected = answers[qIndex];
  const total = questions.length;
  const answeredCount = Object.keys(answers).length;
  const subtest = SUBTESTS[q.s];
  return (
    <Page narrow>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14, gap: 12, flexWrap: 'wrap' }}>
        <Pill color={T.orange2}>{WELCOME.subareaWord} {subtest.roman} · {subtest.label}</Pill>
        <span style={{ fontFamily: T.sans, fontSize: 13, color: T.muted, fontWeight: 600 }}>Question {qIndex + 1} of {total}</span>
      </div>
      <div style={{ ...baseStyles.cap, fontSize: 10, color: T.muted, marginBottom: 14 }}>{q.d}</div>
      <div style={{ height: 6, background: 'var(--border)', borderRadius: 99, marginBottom: 26, overflow: 'hidden' }}>
        <div style={{ width: `${((qIndex + 1) / total) * 100}%`, height: '100%', background: T.orange, borderRadius: 99, transition: 'width .3s' }} />
      </div>
      <Card style={{ marginBottom: 18, padding: '22px 24px' }}>
        <p id={`q-${qIndex}-stem`} style={{ fontFamily: T.serif, fontSize: 20, lineHeight: 1.55, color: T.ink, margin: 0, fontWeight: 500 }}>{q.q}</p>
      </Card>
      <div role="radiogroup" aria-labelledby={`q-${qIndex}-stem`} onKeyDown={radioGroupKeys} style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 28 }}>
        {q.a.map((opt, i) => {
          const isSelected = selected === i;
          return (
            <button key={i} role="radio" aria-checked={isSelected} onClick={() => onAnswer(qIndex, i)}
              tabIndex={isSelected || (selected === undefined && i === 0) ? 0 : -1}
              style={{ textAlign: 'left', padding: '13px 16px', borderRadius: 14, border: `2px solid ${isSelected ? T.orange : T.hairline}`, background: isSelected ? 'var(--accent-bg)' : T.glass, cursor: 'pointer', fontFamily: T.sans, fontSize: 15.5, color: T.ink, transition: 'all .15s', display: 'flex', alignItems: 'center', gap: 13 }}>
              <span aria-hidden="true" style={{ width: 28, height: 28, borderRadius: '50%', flexShrink: 0, border: `2px solid ${isSelected ? T.orange : T.hairline}`, background: isSelected ? T.orange : 'transparent', color: isSelected ? '#fff' : T.muted, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, fontWeight: 800 }}>{['A', 'B', 'C', 'D'][i]}</span>
              <span style={{ lineHeight: 1.5 }}>{opt}</span>
            </button>
          );
        })}
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
        <Btn onClick={() => onNav(-1)} variant="ghost" disabled={qIndex === 0} style={{ padding: '11px 22px' }}>← Back</Btn>
        <span style={{ fontFamily: T.sans, fontSize: 12, color: T.muted, fontWeight: 600 }}>{answeredCount} of {total} answered</span>
        {qIndex < total - 1
          ? <Btn onClick={() => onNav(1)} variant="primary" style={{ padding: '11px 24px' }}>Next →</Btn>
          : <Btn onClick={onSubmit} variant="accent" disabled={answeredCount < total} style={{ padding: '11px 24px' }}>{answeredCount < total ? `${total - answeredCount} unanswered` : `Submit ${phase}`}</Btn>}
      </div>
    </Page>
  );
};

// ─── REVIEW INCORRECT ──────────────────────────────────────
const ReviewIncorrect = ({ items, onBack }) => {
  const [idx, setIdx] = useState(0);
  const cur = items[idx];
  const q = cur.q;
  return (
    <Page narrow>
      <button onClick={onBack} style={{ ...baseStyles.cap, fontSize: 10, color: T.muted, background: 'none', border: 'none', cursor: 'pointer', padding: 0, marginBottom: 18 }}>← Back to results</button>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14, gap: 12 }}>
        <Pill color={T.red} bg={T.redBg}>Missed · {WELCOME.subareaWord} {SUBTESTS[q.s]?.roman}</Pill>
        <span style={{ fontFamily: T.sans, fontSize: 12, color: T.muted }}>Item {idx + 1} of {items.length}</span>
      </div>
      <div style={{ ...baseStyles.cap, fontSize: 10, color: T.muted, marginBottom: 14 }}>{q.d}</div>
      <Card style={{ marginBottom: 16, padding: '20px 22px' }}>
        <p style={{ fontFamily: T.serif, fontSize: 19, lineHeight: 1.5, color: T.ink, margin: 0, fontWeight: 500 }}>{q.q}</p>
      </Card>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 20 }}>
        {q.a.map((opt, i) => {
          const isCorrect = i === q.c;
          const isUser = i === cur.user;
          let bg = T.glass, border = T.hairline, ring = T.hairline, rbg = 'transparent', rfg = T.muted, marker = null;
          if (isCorrect) { bg = 'var(--green-bg)'; border = 'var(--green-border)'; ring = T.green; rbg = T.green; rfg = '#fff'; marker = <span style={{ fontFamily: T.sans, fontSize: 11, fontWeight: 700, color: T.green, marginLeft: 'auto', whiteSpace: 'nowrap' }}>✓ Correct</span>; }
          else if (isUser) { bg = 'var(--red-bg)'; border = 'var(--red-border)'; ring = T.red; rbg = T.red; rfg = '#fff'; marker = <span style={{ fontFamily: T.sans, fontSize: 11, fontWeight: 700, color: T.red, marginLeft: 'auto', whiteSpace: 'nowrap' }}>✗ Your answer</span>; }
          return (
            <div key={i} style={{ padding: '12px 16px', borderRadius: 14, border: `2px solid ${border}`, background: bg, fontFamily: T.sans, fontSize: 15, color: T.ink, display: 'flex', alignItems: 'center', gap: 13 }}>
              <span style={{ width: 28, height: 28, borderRadius: '50%', flexShrink: 0, border: `2px solid ${ring}`, background: rbg, color: rfg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, fontWeight: 800 }}>{['A', 'B', 'C', 'D'][i]}</span>
              <span style={{ flex: 1, lineHeight: 1.5 }}>{opt}</span>
              {marker}
            </div>
          );
        })}
      </div>
      <Card style={{ marginBottom: 24, background: 'var(--accent-bg)' }}>
        <div style={{ ...baseStyles.cap, fontSize: 10, color: T.orange2, marginBottom: 8 }}>Annotation</div>
        <p style={{ fontFamily: T.sans, fontSize: 15, lineHeight: 1.6, color: T.ink, margin: 0 }}>{q.r}</p>
      </Card>
      <div style={{ display: 'flex', justifyContent: 'space-between', gap: 14 }}>
        <Btn onClick={() => setIdx(Math.max(0, idx - 1))} variant="ghost" disabled={idx === 0} style={{ padding: '11px 22px' }}>← Previous</Btn>
        <Btn onClick={() => idx < items.length - 1 ? setIdx(idx + 1) : onBack()} variant="primary" style={{ padding: '11px 22px' }}>{idx < items.length - 1 ? 'Next →' : 'Done'}</Btn>
      </div>
    </Page>
  );
};

// ─── RESULTS ───────────────────────────────────────────────
const Results = ({ scores, weakDomains, onContinue, isPost, pretestScores, sourceQuestions, sourceAnswers }) => {
  const [reviewing, setReviewing] = useState(false);
  const overall = Object.values(scores.subtests).reduce((a, b) => ({ correct: a.correct + b.correct, total: a.total + b.total }), { correct: 0, total: 0 });
  const overallPct = pct(overall.correct, overall.total);
  const missed = sourceQuestions ? sourceQuestions.map((q, i) => ({ q, i, user: sourceAnswers?.[i] })).filter(x => x.user !== x.q.c) : [];
  if (reviewing && missed.length > 0) return <ReviewIncorrect items={missed} onBack={() => setReviewing(false)} />;
  return (
    <Page narrow>
      <header style={{ textAlign: 'center', marginBottom: 26 }}>
        <div style={{ fontSize: 46, marginBottom: 6 }}>{overallPct >= 70 ? '📈' : '📊'}</div>
        <Cap color={T.orange2} mb={8}>{isPost ? 'Post-Test · Final Examination' : 'Pretest · Diagnostic'}</Cap>
        <h2 style={{ fontFamily: T.sans, fontWeight: 800, fontSize: '2rem', color: T.ink, letterSpacing: '-.02em', margin: '0 0 8px' }}>{isPost ? 'Final Results' : 'Diagnostic Results'}</h2>
        <div style={{ fontFamily: T.sans, fontSize: 16, color: T.muted }}>Overall score: <span style={{ color: T.orange2, fontWeight: 800 }}>{overallPct}%</span> ({overall.correct} of {overall.total})</div>
      </header>
      <Card style={{ marginBottom: 18 }}>
        <Cap color={T.orange2} mb={14}>By {WELCOME.subareaWord}</Cap>
        {Object.entries(scores.subtests).map(([k, v]) => (
          <ProgressRow key={k} value={pct(v.correct, v.total)} label={`${WELCOME.subareaWord} ${SUBTESTS[k]?.roman} · ${SUBTESTS[k]?.label} (${v.correct}/${v.total})`} color={pct(v.correct, v.total) >= 70 ? T.green : T.red} />
        ))}
      </Card>
      <Card style={{ marginBottom: 18 }}>
        <Cap color={T.orange2} mb={14}>By Domain</Cap>
        {Object.entries(scores.domains).map(([d, v]) => {
          const p = pct(v.correct, v.total);
          const needsWork = p < 70;
          return (
            <div key={d} style={{ marginBottom: 12, padding: '12px 14px', borderRadius: 12, background: needsWork ? 'var(--red-bg)' : 'transparent', border: `1px solid ${needsWork ? 'var(--red-border)' : T.hairline}` }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6, gap: 10 }}>
                <span style={{ fontFamily: T.sans, fontSize: 14, fontWeight: 700, color: T.ink }}>{d}</span>
                {needsWork && <Pill color={T.red} bg={T.redBg}>Review</Pill>}
              </div>
              <ProgressRow value={p} label={`${v.correct} of ${v.total} correct`} color={needsWork ? T.red : T.green} />
            </div>
          );
        })}
      </Card>
      {isPost && pretestScores && (
        <Card style={{ marginBottom: 18 }}>
          <Cap color={T.orange2} mb={14}>Growth Across the Course</Cap>
          {Object.entries(scores.domains).map(([d, v]) => {
            const pre = pretestScores.domains[d]; if (!pre) return null;
            const preP = pct(pre.correct, pre.total); const postP = pct(v.correct, v.total); const diff = postP - preP;
            return (
              <div key={d} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 12, padding: '8px 0', borderBottom: `1px solid ${T.hairline}`, fontFamily: T.sans, fontSize: 14 }}>
                <span style={{ color: T.muted }}>{d}</span>
                <span style={{ color: diff > 0 ? T.green : diff < 0 ? T.red : T.muted, fontWeight: 700, whiteSpace: 'nowrap' }}>{preP}% → {postP}% ({diff > 0 ? '+' : ''}{diff}%)</span>
              </div>
            );
          })}
        </Card>
      )}
      {!isPost && weakDomains.length > 0 && (
        <Card style={{ marginBottom: 18, background: 'var(--accent-bg)' }}>
          <Cap color={T.orange2} mb={10}>Recommended Study</Cap>
          <p style={{ fontFamily: T.sans, fontSize: 14, color: T.ink, marginBottom: 12, lineHeight: 1.5 }}>{weakDomains.length} {weakDomains.length === 1 ? 'domain' : 'domains'} below 70%. The course advises study before the post-test.</p>
          {weakDomains.map(d => (
            <div key={d} style={{ fontFamily: T.sans, fontSize: 14, fontWeight: 600, color: T.ink, padding: '3px 0' }}>→ {d}</div>
          ))}
        </Card>
      )}
      {missed.length > 0 && (
        <Btn onClick={() => setReviewing(true)} variant="ghost" style={{ width: '100%', padding: '14px', marginBottom: 12 }}>Review the {missed.length} Missed Question{missed.length > 1 ? 's' : ''}</Btn>
      )}
      {isPost ? (
        <Btn onClick={onContinue} variant="ghost" style={{ width: '100%', padding: '14px' }}>Start a New Course → (clears all progress)</Btn>
      ) : (
        <Btn onClick={onContinue} variant="accent" style={{ width: '100%', padding: '16px' }}>{weakDomains.length > 0 ? `Begin Study Modules (${weakDomains.length})` : 'Proceed to the Post-Test'}</Btn>
      )}
    </Page>
  );
};

// ─── MODULE HUB + LEARNING MODULE ──────────────────────────
const ModuleHub = ({ domains, weakDomains, completedModules, onSelect, onSkip, hasPretest, onPretest }) => {
  const weakDone = weakDomains.every(d => completedModules.includes(d));
  return (
  <Page narrow>
    <header style={{ textAlign: 'center', marginBottom: 26 }}>
      <Cap color={T.orange2} mb={8}>The Course of Study</Cap>
      <h2 style={{ fontFamily: T.sans, fontWeight: 800, fontSize: '2rem', color: T.ink, letterSpacing: '-.02em', margin: 0 }}>Your Study Plan</h2>
      <p style={{ fontFamily: T.sans, fontSize: 15, color: T.muted, marginTop: 10, maxWidth: 560, marginLeft: 'auto', marginRight: 'auto', lineHeight: 1.5 }}>
        {!hasPretest ? 'Every module is open. Take the pretest to see which modules to study first.' : weakDomains.length > 0 ? 'Modules flagged from your pretest are listed first. Start there. Every module is open to study.' : 'No domains fell below 70% on your pretest. Study any module, or proceed to the post-test.'}
      </p>
    </header>
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
      {domains.map((d, i) => {
        const mod = MODULES[d];
        const done = completedModules.includes(d);
        const flagged = weakDomains.includes(d);
        return (
          <Card key={d} className="lift" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16, padding: '16px 20px' }}>
            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 5, flexWrap: 'wrap' }}>
                <Cap color={T.muted}>Module {String(i + 1).padStart(2, '0')}</Cap>
                {done && <Pill color={T.green} bg={T.greenBg}>✓ Completed</Pill>}
                {flagged && !done && <Pill color={T.red} bg={T.redBg}>Review</Pill>}
              </div>
              <h3 style={{ fontFamily: T.sans, fontWeight: 700, fontSize: 17, color: T.ink, margin: '0 0 3px', letterSpacing: '-.01em' }}>{d}</h3>
              <p style={{ fontFamily: T.sans, fontSize: 13, color: T.muted, margin: 0 }}>{mod?.concepts?.length || 0} concepts · {mod?.practice?.length || 0} check questions · {PRACTICE_BANK[d]?.length || 0} in the practice bank</p>
            </div>
            <Btn onClick={() => onSelect(d)} variant={done ? 'ghost' : (flagged ? 'accent' : 'primary')} style={{ padding: '10px 22px' }}>{done ? 'Revisit' : 'Begin →'}</Btn>
          </Card>
        );
      })}
    </div>
    <div style={{ marginTop: 28, textAlign: 'center' }}>
      <p style={{ fontFamily: T.sans, fontSize: 12, fontWeight: 600, color: T.muted, marginBottom: 14 }}>{completedModules.length} of {domains.length} modules completed{weakDomains.length > 0 ? ` · ${weakDomains.filter(d => completedModules.includes(d)).length} of ${weakDomains.length} flagged` : ''}</p>
      {hasPretest
        ? <Btn onClick={onSkip} variant={weakDone ? 'accent' : 'ghost'} style={{ padding: '14px 36px' }}>{weakDone ? 'Begin Post-Test →' : 'Skip to Post-Test →'}</Btn>
        : <Btn onClick={onPretest} variant="ghost" style={{ padding: '14px 36px' }}>Take the Pretest →</Btn>}
    </div>
  </Page>
  );
};

// Concept study is the lesson player: one idea per screen, narration synced to
// the page, then the case, key terms, sort, and self-check for each concept.
const ConceptStudy = ({ domain, conceptProgress, onConceptView, onConceptRate, onBack, onStartPractice }) => (
  <LessonPlayer key={domain} domain={domain} concepts={MODULES[domain].concepts}
    enhancements={MODULE_ENHANCEMENTS[domain]} lessons={LESSONS[domain]}
    progress={conceptProgress?.[domain] || {}}
    onConceptView={onConceptView} onConceptRate={onConceptRate} onBack={onBack} onStartPractice={onStartPractice}
    renderVisual={(c) => (c.animatedVisual ? <AnimatedVisual kind={c.animatedVisual} color="#a14a1f" /> : null)} />
);

const LearningModule = ({ domain, phase, pqIndex, pAnswers, onPAnswer, onBack, onStartPractice, onFinish, conceptProgress, onConceptView, onConceptRate }) => {
  const mod = MODULES[domain];
  const pq = mod.practice[pqIndex];
  const pSelected = pAnswers[pqIndex];
  if (phase === 'content') return (
    <ConceptStudy domain={domain} conceptProgress={conceptProgress} onConceptView={onConceptView} onConceptRate={onConceptRate} onBack={onBack} onStartPractice={onStartPractice} />
  );
  return (
    <Page narrow>
      <Cap color={T.orange2} mb={8}>{domain} · Practice</Cap>
      <div style={{ ...baseStyles.cap, fontSize: 10, color: T.muted, marginBottom: 18 }}>Question {pqIndex + 1} of {mod.practice.length}</div>
      <Card style={{ marginBottom: 16, padding: '20px 22px' }}>
        <p id={`pq-${pqIndex}-stem`} style={{ fontFamily: T.serif, fontSize: 19, lineHeight: 1.5, color: T.ink, margin: 0, fontWeight: 500 }}>{pq.q}</p>
      </Card>
      <div role="radiogroup" aria-labelledby={`pq-${pqIndex}-stem`} onKeyDown={radioGroupKeys} style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 20 }}>
        {pq.a.map((opt, i) => {
          const isSelected = pSelected === i;
          const showFeedback = pSelected !== undefined;
          const isCorrect = i === pq.c;
          let bg = T.glass, border = T.hairline, ring = T.hairline, rbg = 'transparent', rfg = T.muted;
          if (showFeedback && isCorrect) { bg = 'var(--green-bg)'; border = 'var(--green-border)'; ring = T.green; rbg = T.green; rfg = '#fff'; }
          else if (showFeedback && isSelected && !isCorrect) { bg = 'var(--red-bg)'; border = 'var(--red-border)'; ring = T.red; rbg = T.red; rfg = '#fff'; }
          else if (isSelected) { bg = 'var(--accent-bg)'; border = T.orange; ring = T.orange; rbg = T.orange; rfg = '#fff'; }
          return (
            <button key={i} role="radio" aria-checked={isSelected} onClick={() => !showFeedback && onPAnswer(pqIndex, i)} disabled={showFeedback}
              tabIndex={isSelected || (pSelected === undefined && i === 0) ? 0 : -1}
              style={{ textAlign: 'left', padding: '12px 16px', borderRadius: 14, border: `2px solid ${border}`, background: bg, cursor: showFeedback ? 'default' : 'pointer', fontFamily: T.sans, fontSize: 15, color: T.ink, display: 'flex', gap: 13, alignItems: 'center' }}>
              <span aria-hidden="true" style={{ width: 28, height: 28, borderRadius: '50%', flexShrink: 0, border: `2px solid ${ring}`, background: rbg, color: rfg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, fontWeight: 800 }}>{['A', 'B', 'C', 'D'][i]}</span>
              <span style={{ flex: 1, lineHeight: 1.5 }}>{opt}</span>
              {showFeedback && isCorrect && <span style={{ fontFamily: T.sans, fontSize: 11, fontWeight: 700, color: T.green, marginLeft: 'auto' }}>✓</span>}
              {showFeedback && isSelected && !isCorrect && <span style={{ fontFamily: T.sans, fontSize: 11, fontWeight: 700, color: T.red, marginLeft: 'auto' }}>✗</span>}
            </button>
          );
        })}
      </div>
      {pSelected !== undefined && (
        <Card style={{ marginBottom: 18, background: 'var(--accent-bg)' }}>
          <Cap color={T.orange2} mb={8}>Annotation</Cap>
          <p style={{ fontFamily: T.sans, fontSize: 15, lineHeight: 1.6, color: T.ink, margin: 0 }}>{pq.r}</p>
        </Card>
      )}
      {pSelected !== undefined && (
        pqIndex < mod.practice.length - 1
          ? <Btn onClick={() => onPAnswer('next')} variant="primary" style={{ width: '100%', padding: '14px' }}>Next Question →</Btn>
          : <Btn onClick={onFinish} variant="accent" style={{ width: '100%', padding: '14px' }}>✓ Complete Module</Btn>
      )}
    </Page>
  );
};

// ─── DOMAIN GRID (used by Flashcards + Quiz pickers) ───────
const DomainGrid = ({ onSelect, getCounts }) => {
  // dynamic — one bucket per SUBTESTS key, no hardcoded coupling
  const groups = Object.fromEntries(Object.keys(SUBTESTS).map(k => [k, []]));
  Object.keys(MODULES).forEach(d => {
    const subtest = (PRETEST.find(q => q.d === d) || POSTTEST.find(q => q.d === d) || {}).s || Object.keys(SUBTESTS)[0];
    groups[subtest].push(d);
  });
  return (
    <div>
      {Object.entries(groups).map(([k, domains]) => domains.length === 0 ? null : (
        <div key={k} style={{ marginBottom: 24 }}>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 10, marginBottom: 12 }}>
            <Cap color={T.orange2}>{WELCOME.subareaWord} {SUBTESTS[k]?.roman}</Cap>
            <span style={{ fontFamily: T.sans, fontSize: 14, fontWeight: 600, color: T.ink }}>{SUBTESTS[k]?.label}</span>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(230px, 1fr))', gap: 10 }}>
            {domains.map((d) => {
              const meta = getCounts ? getCounts(d) : null;
              return (
                <button key={d} onClick={() => onSelect(d)} className="lift"
                  style={{ textAlign: 'left', padding: '14px 16px', borderRadius: 14, border: `1px solid ${T.hairline}`, background: T.glass, backdropFilter: 'blur(14px)', WebkitBackdropFilter: 'blur(14px)', boxShadow: T.shadow, cursor: 'pointer' }}>
                  <div style={{ fontFamily: T.sans, fontWeight: 700, fontSize: 15, color: T.ink, lineHeight: 1.3, marginBottom: 4 }}>{d}</div>
                  {meta && <div style={{ fontFamily: T.sans, fontSize: 11, fontWeight: 600, color: T.muted }}>{meta}</div>}
                </button>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
};

// ─── FLASHCARDS ────────────────────────────────────────────
const Flashcards = ({ st, up }) => {
  if (!st.fcDomain) return (
    <Page narrow>
      <header style={{ textAlign: 'center', marginBottom: 26 }}>
        <Cap color={T.orange2} mb={8}>The Reading Cards</Cap>
        <h2 style={{ fontFamily: T.sans, fontWeight: 800, fontSize: '2rem', color: T.ink, letterSpacing: '-.02em', margin: 0 }}>Flashcards</h2>
        <p style={{ fontFamily: T.sans, fontSize: 15, color: T.muted, marginTop: 10 }}>Choose a domain to study its key concepts.</p>
      </header>
      <DomainGrid getCounts={d => `${MODULES[d].concepts.length} concepts`} onSelect={d => {
        const order = shuffle(MODULES[d].concepts.map((_, i) => i));
        up({ fcDomain: d, fcOrder: order, fcPos: 0, fcFlipped: false, fcKnown: [] });
      }} />
    </Page>
  );
  const mod = MODULES[st.fcDomain];
  const order = st.fcOrder.length ? st.fcOrder : mod.concepts.map((_, i) => i);
  const remaining = order.filter(idx => !st.fcKnown.includes(idx));
  const allKnown = remaining.length === 0;
  const safePos = Math.min(st.fcPos, Math.max(0, remaining.length - 1));
  const conceptIdx = remaining[safePos] ?? order[0];
  const concept = mod.concepts[conceptIdx];
  const isKnown = st.fcKnown.includes(conceptIdx);
  const advance = (delta) => {
    if (remaining.length === 0) return;
    const next = (safePos + delta + remaining.length) % remaining.length;
    up({ fcPos: next, fcFlipped: false });
  };
  return (
    <Page narrow>
      <button onClick={() => up({ fcDomain: null, fcOrder: [], fcPos: 0, fcFlipped: false, fcKnown: [] })} style={{ ...baseStyles.cap, fontSize: 10, color: T.muted, background: 'none', border: 'none', cursor: 'pointer', padding: 0, marginBottom: 18 }}>← Choose another domain</button>
      <Cap color={T.orange2} mb={6}>{st.fcDomain}</Cap>
      <p style={{ fontFamily: T.sans, fontSize: 13, color: T.muted, marginBottom: 18, fontWeight: 600 }}>
        {allKnown ? `All ${order.length} cards marked known.` : `Card ${safePos + 1} of ${remaining.length} · ${st.fcKnown.length} marked known`}
      </p>
      {!allKnown && (
        <div role="button" tabIndex={0} aria-pressed={st.fcFlipped} aria-label={`Flashcard ${safePos + 1} of ${remaining.length}. Press Space or Enter to flip.`}
          onClick={() => up({ fcFlipped: !st.fcFlipped })}
          onKeyDown={(e) => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); up({ fcFlipped: !st.fcFlipped }); } }}
          style={{ minHeight: 280, padding: 36, marginBottom: 18, background: T.glass, backdropFilter: 'blur(14px)', WebkitBackdropFilter: 'blur(14px)', border: `1px solid ${T.hairline}`, borderTop: `3px solid ${T.orange}`, borderRadius: 18, boxShadow: T.shadow, cursor: 'pointer', display: 'flex', flexDirection: 'column', justifyContent: 'center', outline: 'none' }}>
          <Cap color={T.orange2} mb={16}>{st.fcFlipped ? 'Detail · tap or press Space to flip' : 'Concept · tap or press Space to flip'}</Cap>
          {!st.fcFlipped
            ? <div style={{ fontFamily: T.sans, fontWeight: 800, fontSize: 30, color: T.ink, lineHeight: 1.2, letterSpacing: '-.02em' }}>{concept.title}</div>
            : <div style={{ fontFamily: T.serif, fontSize: 17, color: T.ink, lineHeight: 1.7 }}>{concept.body}</div>}
        </div>
      )}
      {allKnown && (
        <Card style={{ textAlign: 'center', marginBottom: 18 }}>
          <Cap color={T.green} mb={8}>Completed</Cap>
          <p style={{ fontFamily: T.sans, fontSize: 16, color: T.ink, marginTop: 8 }}>You have marked every card known. Reset the deck or choose a new domain.</p>
        </Card>
      )}
      <div style={{ display: 'flex', gap: 8, marginBottom: 10 }}>
        <Btn onClick={() => advance(-1)} variant="ghost" disabled={allKnown} style={{ flex: 1, padding: '12px' }}>← Prev</Btn>
        <Btn onClick={() => up({ fcFlipped: !st.fcFlipped })} variant="primary" disabled={allKnown} style={{ flex: 1, padding: '12px' }}>Flip</Btn>
        <Btn onClick={() => advance(1)} variant="ghost" disabled={allKnown} style={{ flex: 1, padding: '12px' }}>Next →</Btn>
      </div>
      <div style={{ display: 'flex', gap: 8 }}>
        <button onClick={() => {
          if (allKnown) return;
          const nextKnown = isKnown ? st.fcKnown.filter(i => i !== conceptIdx) : [...st.fcKnown, conceptIdx];
          const nextRemaining = order.filter(idx => !nextKnown.includes(idx));
          up({ fcKnown: nextKnown, fcFlipped: false, fcPos: Math.min(safePos, Math.max(0, nextRemaining.length - 1)) });
        }} disabled={allKnown}
          style={{ fontFamily: T.sans, fontSize: 12, fontWeight: 700, flex: 2, padding: '12px', borderRadius: 99, border: `1.5px solid ${isKnown ? T.green : T.hairline}`, background: isKnown ? 'var(--green-bg)' : 'transparent', color: isKnown ? T.green : T.ink, cursor: allKnown ? 'default' : 'pointer' }}>
          {isKnown ? '✓ Marked known · tap to unmark' : 'Mark known'}
        </button>
        <Btn onClick={() => up({ fcOrder: shuffle(order), fcPos: 0, fcFlipped: false })} variant="ghost" style={{ flex: 1, padding: '12px', fontSize: 12 }}>Shuffle</Btn>
        <Btn onClick={() => up({ fcKnown: [], fcPos: 0, fcFlipped: false })} variant="ghost" style={{ flex: 1, padding: '12px', fontSize: 12 }}>Reset</Btn>
      </div>
    </Page>
  );
};

// ─── QUIZ PICKER + RESULTS ─────────────────────────────────
const QuizPicker = ({ pool, onStart }) => {
  const [len, setLen] = useState(10);
  return (
    <Page narrow>
      <header style={{ textAlign: 'center', marginBottom: 26 }}>
        <Cap color={T.orange2} mb={8}>The Brief Examination</Cap>
        <h2 style={{ fontFamily: T.sans, fontWeight: 800, fontSize: '2rem', color: T.ink, letterSpacing: '-.02em', margin: 0 }}>Quick Quiz</h2>
        <p style={{ fontFamily: T.sans, fontSize: 15, color: T.muted, marginTop: 10 }}>Choose a domain and quiz length.</p>
      </header>
      <div style={{ display: 'flex', gap: 10, marginBottom: 26, justifyContent: 'center' }}>
        {[5, 10, 20].map(n => (
          <button key={n} onClick={() => setLen(n)}
            style={{ fontFamily: T.sans, fontSize: 13, fontWeight: 700, padding: '10px 26px', borderRadius: 99, border: `2px solid ${len === n ? T.orange : T.hairline}`, background: len === n ? 'var(--accent-bg)' : 'transparent', color: len === n ? T.orange2 : T.muted, cursor: 'pointer' }}>
            {n} questions
          </button>
        ))}
      </div>
      <DomainGrid getCounts={d => `${pool[d]?.length || 0} questions in pool`} onSelect={d => {
        const available = pool[d] || [];
        if (available.length === 0) return;
        const take = Math.min(len, available.length);
        onStart(d, len, shuffle(available).slice(0, take));
      }} />
    </Page>
  );
};

const QuizResults = ({ domain, qs, answers, onRetry, onPick }) => {
  const [reviewing, setReviewing] = useState(false);
  const correct = qs.filter((q, i) => answers[i] === q.c).length;
  const p = pct(correct, qs.length);
  const missed = qs.map((q, i) => ({ q, i, user: answers[i] })).filter(x => x.user !== x.q.c);
  if (reviewing && missed.length > 0) return <ReviewIncorrect items={missed} onBack={() => setReviewing(false)} />;
  return (
    <Page narrow>
      <header style={{ textAlign: 'center', marginBottom: 28 }}>
        <Cap color={T.orange2} mb={10}>{domain} · Quick Quiz</Cap>
        <div style={{ fontFamily: T.sans, fontSize: 64, fontWeight: 800, color: p >= 70 ? T.green : T.red, lineHeight: 1, marginBottom: 10, letterSpacing: '-.02em' }}>{p}%</div>
        <p style={{ fontFamily: T.sans, fontSize: 16, color: T.muted }}>{correct} of {qs.length} correct</p>
      </header>
      {missed.length > 0 && (
        <Btn onClick={() => setReviewing(true)} variant="ghost" style={{ width: '100%', padding: '14px', marginBottom: 12 }}>Review the {missed.length} Missed</Btn>
      )}
      <Btn onClick={onRetry} variant="primary" style={{ width: '100%', padding: '14px', marginBottom: 12 }}>Retry this quiz</Btn>
      <Btn onClick={onPick} variant="ghost" style={{ width: '100%', padding: '14px' }}>← Choose another domain</Btn>
    </Page>
  );
};

// ─── CONSTRUCTED RESPONSE ──────────────────────────────────
const ConstructedResponse = ({ st, up }) => {
  const prompt = CR_PROMPTS.find(p => p.id === st.crPromptId) || CR_PROMPTS[0];
  const draftKey = `${STORAGE_KEY}-cr-draft-${prompt.id}`;
  const [draft, setDraft] = useState('');
  useEffect(() => { try { setDraft(localStorage.getItem(draftKey) || ''); } catch { setDraft(''); } }, [draftKey]);
  const saveDraft = (val) => { setDraft(val); try { localStorage.setItem(draftKey, val); } catch {} };
  const wordCount = draft.trim() ? draft.trim().split(/\s+/).length : 0;
  const setSelf = (idx, level) => { const next = { ...st.crSelfScore, [idx]: level }; const patch = { crSelfScore: next }; if (Object.keys(next).length === prompt.rubric.length) { patch.crScored = { ...(st.crScored || {}), [prompt.id]: next }; track('cr_selfscored', { promptId: prompt.id, scores: next }); } up(patch); };
  const tally = (() => { const v = Object.values(st.crSelfScore || {}); if (!v.length) return null; return v.reduce((a, x) => { a[x] = (a[x] || 0) + 1; return a; }, {}); })();
  const tab = (id, label) => {
    const active = st.crView === id;
    return (
      <button onClick={() => up({ crView: id })}
        style={{ fontFamily: T.sans, fontSize: 12, fontWeight: 700, flex: 1, padding: '11px', borderRadius: 99, border: `1.5px solid ${active ? T.orange : T.hairline}`, background: active ? 'var(--accent-bg)' : 'transparent', color: active ? T.orange2 : T.muted, cursor: 'pointer' }}>{label}</button>
    );
  };
  return (
    <Page narrow>
      <header style={{ textAlign: 'center', marginBottom: 24 }}>
        <Cap color={T.orange2} mb={8}>The Written Assignment</Cap>
        <h2 style={{ fontFamily: T.sans, fontWeight: 800, fontSize: '2rem', color: T.ink, letterSpacing: '-.02em', margin: 0 }}>Constructed Response</h2>
        <p style={{ fontFamily: T.sans, fontSize: 15, color: T.muted, marginTop: 10 }}>{WELCOME.crSubtitle || 'Case-study analysis · constructed-response practice'}</p>
      </header>
      <div style={{ display: 'flex', gap: 10, marginBottom: 16, flexWrap: 'wrap' }}>
        {CR_PROMPTS.map((p, i) => {
          const active = p.id === st.crPromptId;
          return (
            <button key={p.id} onClick={() => up({ crPromptId: p.id, crView: 'prompt', crSelfScore: {} })} className="lift"
              style={{ flex: 1, minWidth: 240, padding: '14px 18px', borderRadius: 14, border: `2px solid ${active ? T.orange : T.hairline}`, background: active ? 'var(--accent-bg)' : T.glass, backdropFilter: 'blur(14px)', WebkitBackdropFilter: 'blur(14px)', boxShadow: T.shadow, cursor: 'pointer', textAlign: 'left' }}>
              <Cap color={T.orange2} mb={4}>Case Study {String(i + 1).padStart(2, '0')}</Cap>
              <div style={{ fontFamily: T.sans, fontSize: 15, color: T.ink, fontWeight: 700, lineHeight: 1.3 }}>{p.title}</div>
            </button>
          );
        })}
      </div>
      <div style={{ display: 'flex', gap: 8, marginBottom: 22 }}>{tab('prompt', 'Prompt + Draft')}{tab('rubric', 'Rubric')}{tab('exemplar', 'Exemplar')}</div>

      {st.crView === 'prompt' && (
        <>
          <Card style={{ marginBottom: 16 }}>
            <Cap color={T.orange2} mb={10}>Scenario</Cap>
            <p style={{ fontFamily: T.serif, fontSize: 16, lineHeight: 1.65, color: T.ink, margin: 0, whiteSpace: 'pre-wrap' }}>{prompt.scenario}</p>
          </Card>
          <Card style={{ marginBottom: 18, background: 'var(--accent-bg)' }}>
            <Cap color={T.orange2} mb={10}>Your Task</Cap>
            <p style={{ fontFamily: T.serif, fontSize: 16, lineHeight: 1.65, color: T.ink, margin: 0, whiteSpace: 'pre-wrap' }}>{prompt.task}</p>
          </Card>
          <div style={{ marginBottom: 16 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 8 }}>
              <Cap color={T.orange2}>Your Draft</Cap>
              <span style={{ fontFamily: T.sans, fontSize: 12, color: T.muted }}>{wordCount} words · saved locally</span>
            </div>
            <textarea value={draft} onChange={(e) => saveDraft(e.target.value)} placeholder="Compose your response here. Address each numbered part of the task. Your draft is saved automatically."
              aria-label="Draft response"
              onFocus={(e) => { e.target.style.boxShadow = '0 0 0 3px var(--accent-bg)'; e.target.style.borderColor = T.orange; }}
              onBlur={(e) => { e.target.style.boxShadow = 'none'; e.target.style.borderColor = 'var(--border)'; }}
              style={{ width: '100%', minHeight: 320, padding: '18px 20px', borderRadius: 14, border: `1.5px solid ${T.hairline}`, background: 'var(--surface-solid)', color: T.ink, fontSize: 16, lineHeight: 1.65, fontFamily: T.serif, resize: 'vertical', outline: 'none', transition: 'box-shadow .15s, border-color .15s', boxSizing: 'border-box' }} />
            <div style={{ display: 'flex', gap: 10, marginTop: 14, flexWrap: 'wrap' }}>
              <Btn onClick={() => up({ crView: 'rubric' })} variant="accent" style={{ flex: 1, minWidth: 160, padding: '14px' }}>Score with Rubric →</Btn>
              <Btn onClick={() => up({ crView: 'exemplar' })} variant="ghost" style={{ flex: 1, minWidth: 160, padding: '14px' }}>Compare to Exemplar →</Btn>
              <Btn onClick={() => saveDraft('')} variant="ghost" style={{ padding: '14px 20px' }}>Clear</Btn>
            </div>
          </div>
        </>
      )}

      {st.crView === 'rubric' && (
        <>
          <Card style={{ marginBottom: 18 }}>
            <Cap color={T.orange2} mb={8}>How to Use This Rubric</Cap>
            <p style={{ fontFamily: T.sans, fontSize: 14, color: T.ink, lineHeight: 1.6, margin: 0 }}>For each criterion, choose the level that best describes your draft. Be honest — the goal is to identify what to revise.</p>
          </Card>
          {prompt.rubric.map((r, i) => {
            const sel = st.crSelfScore?.[i];
            const Btn3 = (level, label, c, bg) => (
              <button onClick={() => setSelf(i, level)}
                style={{ fontFamily: T.sans, fontSize: 11, fontWeight: 700, flex: 1, padding: '11px', borderRadius: 10, border: `2px solid ${sel === level ? c : T.hairline}`, background: sel === level ? bg : 'transparent', color: sel === level ? c : T.muted, cursor: 'pointer' }}>{label}</button>
            );
            return (
              <Card key={i} style={{ marginBottom: 14 }}>
                <Cap color={T.orange2} mb={6}>Criterion {String(i + 1).padStart(2, '0')}</Cap>
                <h3 style={{ fontFamily: T.sans, fontWeight: 700, fontSize: 17, color: T.ink, marginBottom: 14, letterSpacing: '-.01em' }}>{r.criterion}</h3>
                <div style={{ fontFamily: T.sans, fontSize: 14, color: T.ink, lineHeight: 1.55, marginBottom: 6 }}><span style={{ ...baseStyles.cap, fontSize: 9, color: T.green, marginRight: 8 }}>Strong</span>{r.high}</div>
                <div style={{ fontFamily: T.sans, fontSize: 14, color: T.ink, lineHeight: 1.55, marginBottom: 6 }}><span style={{ ...baseStyles.cap, fontSize: 9, color: T.orange2, marginRight: 8 }}>Developing</span>{r.mid}</div>
                <div style={{ fontFamily: T.sans, fontSize: 14, color: T.ink, lineHeight: 1.55, marginBottom: 14 }}><span style={{ ...baseStyles.cap, fontSize: 9, color: T.red, marginRight: 8 }}>Limited</span>{r.low}</div>
                <div style={{ display: 'flex', gap: 6 }}>
                  {Btn3('high', '3 · Strong', T.green, 'var(--green-bg)')}
                  {Btn3('mid', '2 · Developing', T.orange2, 'var(--accent-bg)')}
                  {Btn3('low', '1 · Limited', T.red, 'var(--red-bg)')}
                </div>
              </Card>
            );
          })}
          {tally && (
            <Card style={{ background: 'var(--accent-bg)' }}>
              <Cap color={T.orange2} mb={8}>Self-Assessment</Cap>
              <p style={{ fontFamily: T.sans, fontSize: 15, color: T.ink, marginBottom: 6 }}>
                Strong (3): <strong>{tally.high || 0}</strong> · Developing (2): <strong>{tally.mid || 0}</strong> · Limited (1): <strong>{tally.low || 0}</strong>
              </p>
              <p style={{ fontFamily: T.sans, fontSize: 13, color: T.muted, lineHeight: 1.5, margin: 0 }}>Revise any criterion you scored Developing or Limited, then compare to the exemplar response.</p>
            </Card>
          )}
        </>
      )}

      {st.crView === 'exemplar' && (
        <>
          <Card style={{ marginBottom: 16, background: 'var(--green-bg)', border: '1px solid var(--green-border)' }}>
            <Cap color={T.green} mb={6}>Exemplar Response</Cap>
            <p style={{ fontFamily: T.sans, fontSize: 14, color: T.ink, lineHeight: 1.55, margin: 0 }}>This is one strong response — not the only correct answer. Compare structure, evidence use, and how each task element is addressed.</p>
          </Card>
          <Card>
            <p style={{ fontFamily: T.serif, fontSize: 16, lineHeight: 1.7, color: T.ink, margin: 0, whiteSpace: 'pre-wrap' }}>{prompt.exemplar}</p>
          </Card>
          <Btn onClick={() => up({ crView: 'prompt' })} variant="primary" style={{ width: '100%', marginTop: 18, padding: '14px' }}>← Back to Draft</Btn>
        </>
      )}
    </Page>
  );
};

// ─── READINESS PROJECTION + ERROR ANALYSIS (My Progress) ───
// Sparkline of scored-attempt trajectory with the pass bar drawn as a line.
const AttemptSparkline = ({ attempts }) => {
  const pts = attempts.slice(-12);
  const W = 320, H = 84, pad = 6;
  const bw = Math.min(24, (W - pad * 2) / Math.max(pts.length, 1) - 4);
  const y = (scaled) => H - pad - ((scaled - SCALE_MIN) / (SCALE_MAX - SCALE_MIN)) * (H - pad * 2);
  const passY = y(PASS_SCALED);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Trajectory of your last ${pts.length} scored attempts against the 520 pass bar`} style={{ width: '100%', maxWidth: 360, height: 'auto', display: 'block' }}>
      {pts.map((a, i) => {
        const scaled = pctToScaled(a.pct);
        const x = pad + i * ((W - pad * 2) / pts.length) + 2;
        const top = y(scaled);
        return <rect key={i} x={x} y={top} width={bw} height={Math.max(2, H - pad - top)} rx={3}
          fill={scaled >= PASS_SCALED ? 'var(--green)' : 'var(--accent)'} opacity={0.55 + 0.45 * ((i + 1) / pts.length)}>
          <title>{`${a.kind} · ${a.pct}% (~${scaled} scaled)`}</title>
        </rect>;
      })}
      <line x1={0} x2={W} y1={passY} y2={passY} stroke="var(--red)" strokeWidth={1.5} strokeDasharray="5 4" />
      <text x={W - 4} y={passY - 4} textAnchor="end" fontSize={9} fontWeight={700} fill="var(--red)" fontFamily="inherit">pass 520</text>
    </svg>
  );
};

const VERDICT_STYLE = {
  'Ready':         { color: 'var(--green)',  bg: 'var(--green-bg)',  border: 'var(--green-border)' },
  'Borderline':    { color: 'var(--gold)',   bg: 'var(--accent-bg)', border: 'var(--border)' },
  'Keep building': { color: 'var(--red)',    bg: 'var(--red-bg)',    border: 'var(--red-border)' },
};

const ReadinessProjection = ({ attempts }) => {
  const scored = attempts || [];
  // overall projection needs ≥2 scored attempts (minimum-data guard)
  const overallPct2 = scored.length >= 2 ? projectPct(scored.map(a => a.pct)) : null;
  // per-part: each CST part (221/222/245) passes separately — project each
  // part from the attempts that touched it, where the domain→part mapping allows
  const parts = Object.keys(SUBTESTS).map(k => {
    const pcts = scored.filter(a => a.bySubtest && a.bySubtest[k] != null).map(a => a.bySubtest[k]);
    return { k, roman: SUBTESTS[k].roman, label: SUBTESTS[k].label, proj: pcts.length >= 2 ? projectPct(pcts) : null, n: pcts.length };
  });
  // fire the readiness telemetry event once per render of a projection
  useEffect(() => {
    if (overallPct2 != null) track('readiness', { projected: pctToScaled(overallPct2), bar: PASS_SCALED, verdict: verdictFor(overallPct2) });
  }, []);
  if (overallPct2 == null) return (
    <Card style={{ marginBottom: 18 }}>
      <Cap color={T.orange2} mb={10}>Readiness Projection</Cap>
      <p style={{ fontFamily: T.sans, fontSize: 14, color: T.muted, lineHeight: 1.55, margin: 0 }}>Complete more scored practice to unlock your readiness projection. Two or more scored attempts (pretest, quizzes, post-test) are needed.</p>
    </Card>
  );
  const scaled = pctToScaled(overallPct2);
  const verdict = verdictFor(overallPct2);
  const vs = VERDICT_STYLE[verdict];
  return (
    <Card style={{ marginBottom: 18 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10, marginBottom: 14, flexWrap: 'wrap' }}>
        <Cap color={T.orange2}>Readiness Projection</Cap>
        <span style={{ fontFamily: T.sans, fontSize: 11, fontWeight: 800, textTransform: 'uppercase', letterSpacing: '.06em', color: vs.color, background: vs.bg, border: `1px solid ${vs.border}`, padding: '4px 12px', borderRadius: 99, whiteSpace: 'nowrap' }}>{verdict}</span>
      </div>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 10, flexWrap: 'wrap', marginBottom: 4 }}>
        <span style={{ fontFamily: T.sans, fontSize: 44, fontWeight: 800, color: scaled >= PASS_SCALED ? T.green : T.ink, letterSpacing: '-.02em', lineHeight: 1, fontFeatureSettings: "'tnum' 1" }}>~{scaled}</span>
        <span style={{ fontFamily: T.sans, fontSize: 13, color: T.muted, fontWeight: 600 }}>projected scaled score · pass = {PASS_SCALED} of {SCALE_MAX} per part · {overallPct2}% weighted accuracy</span>
      </div>
      <div style={{ margin: '12px 0 6px' }}><AttemptSparkline attempts={scored} /></div>
      <div style={{ marginTop: 10, paddingTop: 10, borderTop: `1px solid ${T.hairline}` }}>
        <Cap color={T.muted} mb={8}>By {WELCOME.subareaWord} · each is passed separately</Cap>
        {parts.map(p => {
          if (p.proj == null) return (
            <div key={p.k} style={{ display: 'flex', justifyContent: 'space-between', gap: 10, padding: '6px 0', fontFamily: T.sans, fontSize: 13.5 }}>
              <span style={{ color: T.ink, fontWeight: 600 }}>{WELCOME.subareaWord} {p.roman} · {p.label}</span>
              <span style={{ color: T.muted, whiteSpace: 'nowrap' }}>more scored practice needed</span>
            </div>
          );
          const pv = verdictFor(p.proj), pvs = VERDICT_STYLE[pv];
          return (
            <div key={p.k} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10, padding: '6px 0', fontFamily: T.sans, fontSize: 13.5 }}>
              <span style={{ color: T.ink, fontWeight: 600, flex: 1 }}>{WELCOME.subareaWord} {p.roman} · {p.label}</span>
              <strong style={{ color: pvs.color, whiteSpace: 'nowrap', fontFeatureSettings: "'tnum' 1" }}>~{pctToScaled(p.proj)}</strong>
              <span style={{ fontFamily: T.sans, fontSize: 10.5, fontWeight: 800, textTransform: 'uppercase', letterSpacing: '.05em', color: pvs.color, background: pvs.bg, border: `1px solid ${pvs.border}`, padding: '2px 9px', borderRadius: 99, whiteSpace: 'nowrap' }}>{pv}</span>
            </div>
          );
        })}
      </div>
      <p style={{ fontFamily: T.sans, fontSize: 11.5, color: T.muted, lineHeight: 1.55, margin: '12px 0 0' }}>Projection based on your practice here (recent attempts weighted most), not a guarantee of passage on the actual examination.</p>
    </Card>
  );
};

// Domain/competency heat map: accuracy across ALL recorded answer events
// (pretest, post-test, quizzes, review), with early-vs-recent trend and the
// three weakest domains deep-linked to their study modules. Cells use the
// solid tinted bases + colored text tokens that pass contrast in both themes,
// and always print the % number — color is never the only signal.
const DomainHeatMap = ({ domainHistory, onOpenModule }) => {
  const rows = Object.keys(MODULES).map(d => {
    const hist = domainHistory?.[d] || [];
    const acc = hist.length ? pct(hist.reduce((a, b) => a + b, 0), hist.length) : null;
    let trend = null;
    if (hist.length >= 6) {
      const half = Math.floor(hist.length / 2);
      const early = pct(hist.slice(0, half).reduce((a, b) => a + b, 0), half);
      const recent = pct(hist.slice(half).reduce((a, b) => a + b, 0), hist.length - half);
      trend = recent - early > 5 ? 'up' : early - recent > 5 ? 'down' : 'flat';
    }
    return { d, acc, n: hist.length, trend, subtest: DOMAIN_SUBTEST[d] };
  });
  const style = (acc) => acc == null
    ? { color: T.muted, bg: 'var(--surface-2)', border: T.hairline }
    : acc >= 80 ? { color: 'var(--green)', bg: 'var(--green-bg)', border: 'var(--green-border)' }
    : acc >= 60 ? { color: 'var(--gold)', bg: 'var(--accent-bg)', border: 'var(--border)' }
    : { color: 'var(--red)', bg: 'var(--red-bg)', border: 'var(--red-border)' };
  const weakest = rows.filter(r => r.acc != null).sort((a, b) => a.acc - b.acc).slice(0, 3);
  const hasData = rows.some(r => r.acc != null);
  return (
    <Card style={{ marginBottom: 18 }}>
      <Cap color={T.orange2} mb={12}>Competency Heat Map · all recorded answers</Cap>
      {!hasData && <p style={{ fontFamily: T.sans, fontSize: 14, color: T.muted, margin: 0, lineHeight: 1.55 }}>Answer scored questions (pretest, quizzes, post-test) to build your domain-by-domain accuracy map.</p>}
      {hasData && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(190px, 1fr))', gap: 8 }}>
          {rows.map(r => {
            const s = style(r.acc);
            return (
              <div key={r.d} style={{ padding: '10px 12px', borderRadius: 12, background: s.bg, border: `1px solid ${s.border}` }}>
                <div style={{ fontFamily: T.sans, fontSize: 12, fontWeight: 700, color: T.ink, lineHeight: 1.3, marginBottom: 4 }}>{r.d}</div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 6 }}>
                  <strong style={{ fontFamily: T.sans, fontSize: 17, color: s.color, fontFeatureSettings: "'tnum' 1" }}>{r.acc == null ? '—' : `${r.acc}%`}</strong>
                  <span style={{ fontFamily: T.sans, fontSize: 10.5, color: T.muted, whiteSpace: 'nowrap' }}>
                    {r.acc == null ? 'no data' : `${r.n} answered`}
                    {r.trend && <span aria-label={r.trend === 'up' ? 'improving' : r.trend === 'down' ? 'declining' : 'steady'} style={{ marginLeft: 4, fontWeight: 800, color: r.trend === 'up' ? 'var(--green)' : r.trend === 'down' ? 'var(--red)' : T.muted }}>{r.trend === 'up' ? '▲' : r.trend === 'down' ? '▼' : '–'}</span>}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}
      {weakest.length > 0 && (
        <div style={{ marginTop: 14, paddingTop: 12, borderTop: `1px solid ${T.hairline}` }}>
          <Cap color={T.muted} mb={8}>Weakest — study these first</Cap>
          {weakest.map((r, i) => (
            <div key={r.d} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10, padding: '5px 0', fontFamily: T.sans, fontSize: 13.5 }}>
              <span style={{ color: T.ink, fontWeight: 600, flex: 1 }}>{i + 1}. {r.d} <span style={{ color: T.muted, fontWeight: 400 }}>({r.acc}%)</span></span>
              <button onClick={() => onOpenModule(r.d)} aria-label={`Open the ${r.d} study module`}
                style={{ fontFamily: T.sans, fontSize: 11.5, fontWeight: 700, color: T.orange2, background: 'var(--accent-bg)', border: `1px solid ${T.hairline}`, padding: '5px 13px', borderRadius: 99, cursor: 'pointer', whiteSpace: 'nowrap' }}>Study →</button>
            </div>
          ))}
        </div>
      )}
    </Card>
  );
};

// "My Misses" review bank card — bank size, retired count, launch button.
const MissBankCard = ({ missBank, onReview }) => {
  const entries = Object.values(missBank || {});
  const active = entries.filter(e => !e.retired && QUESTION_INDEX[e.id]);
  const retired = entries.filter(e => e.retired).length;
  return (
    <Card style={{ marginBottom: 18 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10, marginBottom: 10, flexWrap: 'wrap' }}>
        <Cap color={T.orange2}>My Misses · review bank</Cap>
        {entries.length > 0 && <Pill color={retired === entries.length ? T.green : T.orange2}>{`You've cleared ${retired} of ${entries.length} misses`}</Pill>}
      </div>
      {entries.length === 0
        ? <p style={{ fontFamily: T.sans, fontSize: 14, color: T.muted, margin: 0, lineHeight: 1.55 }}>Questions you miss anywhere in the course collect here for targeted re-drilling. Nothing yet — keep practicing.</p>
        : active.length === 0
          ? <p style={{ fontFamily: T.sans, fontSize: 14, color: T.green, margin: 0, fontWeight: 600 }}>✓ Every missed question has been retired — answered correctly twice in a row on review.</p>
          : <>
              <p style={{ fontFamily: T.sans, fontSize: 14, color: T.ink, margin: '0 0 14px', lineHeight: 1.55 }}>{active.length} missed question{active.length > 1 ? 's' : ''} waiting for review. A question retires after you answer it correctly twice in a row.</p>
              <Btn onClick={onReview} variant="accent" style={{ width: '100%', padding: '13px' }}>Review {active.length} Miss{active.length > 1 ? 'es' : ''} →</Btn>
            </>}
    </Card>
  );
};

// ─── REVIEW MISSES (re-quiz only missed items, shuffled) ────
const ReviewMisses = ({ st, up, onExit }) => {
  const [order] = useState(() => shuffle(Object.values(st.missBank || {}).filter(e => !e.retired && QUESTION_INDEX[e.id]).map(e => e.id)));
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState(null);
  const [results, setResults] = useState([]); // {id, correct}
  if (order.length === 0 || idx >= order.length) {
    const cleared = results.filter(r => r.correct).length;
    return (
      <Page narrow>
        <header style={{ textAlign: 'center', marginBottom: 24 }}>
          <div style={{ fontSize: 44, marginBottom: 6 }}>🎯</div>
          <Cap color={T.orange2} mb={8}>Review Misses · Session Complete</Cap>
          <h2 style={{ fontFamily: T.sans, fontWeight: 800, fontSize: '2rem', color: T.ink, letterSpacing: '-.02em', margin: 0 }}>{cleared} of {results.length} correct</h2>
          <p style={{ fontFamily: T.sans, fontSize: 14, color: T.muted, marginTop: 10, lineHeight: 1.55 }}>Each question retires after two consecutive correct reviews. Misses stay in the bank for next time.</p>
        </header>
        <Btn onClick={onExit} variant="primary" style={{ width: '100%', padding: '14px' }}>← Back to My Progress</Btn>
      </Page>
    );
  }
  const id = order[idx];
  const q = QUESTION_INDEX[id];
  const entry = st.missBank[id];
  const answered = picked != null;
  const choose = (i) => {
    if (answered) return;
    setPicked(i);
    const correct = i === q.c;
    setResults(r => [...r, { id, correct }]);
    const rec = applyAnswerEvents(st.domainHistory, st.missBank, [{ q, correct }], true);
    up(rec);
  };
  return (
    <Page narrow>
      <button onClick={onExit} style={{ ...baseStyles.cap, fontSize: 10, color: T.muted, background: 'none', border: 'none', cursor: 'pointer', padding: 0, marginBottom: 18 }}>← Exit review</button>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14, gap: 12, flexWrap: 'wrap' }}>
        <Pill color={T.orange2}>Review Misses · missed {entry?.missCount || 1}×{entry?.correctStreak ? ` · streak ${entry.correctStreak}/2` : ''}</Pill>
        <span style={{ fontFamily: T.sans, fontSize: 13, color: T.muted, fontWeight: 600 }}>Question {idx + 1} of {order.length}</span>
      </div>
      <div style={{ ...baseStyles.cap, fontSize: 10, color: T.muted, marginBottom: 14 }}>{q.d}</div>
      <Card style={{ marginBottom: 18, padding: '22px 24px' }}>
        <p id="review-stem" style={{ fontFamily: T.serif, fontSize: 20, lineHeight: 1.55, color: T.ink, margin: 0, fontWeight: 500 }}>{q.q}</p>
      </Card>
      <div role="radiogroup" aria-labelledby="review-stem" onKeyDown={radioGroupKeys} style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 20 }}>
        {q.a.map((opt, i) => {
          const isPicked = picked === i;
          const showCorrect = answered && i === q.c;
          const showWrong = answered && isPicked && i !== q.c;
          const border = showCorrect ? 'var(--green-border)' : showWrong ? 'var(--red-border)' : isPicked ? T.orange : T.hairline;
          const bg = showCorrect ? 'var(--green-bg)' : showWrong ? 'var(--red-bg)' : T.glass;
          return (
            <button key={i} role="radio" aria-checked={isPicked} onClick={() => choose(i)} disabled={answered && !isPicked && i !== q.c}
              tabIndex={isPicked || (picked == null && i === 0) ? 0 : -1}
              style={{ textAlign: 'left', padding: '13px 16px', borderRadius: 14, border: `2px solid ${border}`, background: bg, cursor: answered ? 'default' : 'pointer', fontFamily: T.sans, fontSize: 15.5, color: T.ink, display: 'flex', alignItems: 'center', gap: 13 }}>
              <span aria-hidden="true" style={{ width: 28, height: 28, borderRadius: '50%', flexShrink: 0, border: `2px solid ${showCorrect ? T.green : showWrong ? T.red : T.hairline}`, background: showCorrect ? T.green : showWrong ? T.red : 'transparent', color: (showCorrect || showWrong) ? '#fff' : T.muted, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, fontWeight: 800 }}>{['A', 'B', 'C', 'D'][i]}</span>
              <span style={{ flex: 1, lineHeight: 1.5 }}>{opt}</span>
              {showCorrect && <span style={{ fontFamily: T.sans, fontSize: 11, fontWeight: 700, color: T.green, whiteSpace: 'nowrap' }}>✓ Correct</span>}
              {showWrong && <span style={{ fontFamily: T.sans, fontSize: 11, fontWeight: 700, color: T.red, whiteSpace: 'nowrap' }}>✗ Your answer</span>}
            </button>
          );
        })}
      </div>
      {answered && (
        <Card style={{ marginBottom: 20, background: 'var(--accent-bg)' }}>
          <div style={{ ...baseStyles.cap, fontSize: 10, color: T.orange2, marginBottom: 8 }}>Annotation</div>
          <p style={{ fontFamily: T.sans, fontSize: 15, lineHeight: 1.6, color: T.ink, margin: 0 }}>{q.r}</p>
        </Card>
      )}
      <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
        <Btn onClick={() => { setPicked(null); setIdx(idx + 1); }} variant="primary" disabled={!answered} style={{ padding: '12px 26px' }}>{idx < order.length - 1 ? 'Next →' : 'Finish'}</Btn>
      </div>
    </Page>
  );
};

// ─── MY PROGRESS (per-user performance report) ─────────────
// Reads the same persisted state the rest of the app writes — works entirely
// from this device's data, with or without the telemetry backend.
const scoreSummary = (s) => {
  const o = Object.values(s.subtests).reduce((a, b) => ({ correct: a.correct + b.correct, total: a.total + b.total }), { correct: 0, total: 0 });
  return { overallPct: pct(o.correct, o.total), subtests: Object.fromEntries(Object.entries(s.subtests).map(([k, v]) => [k, pct(v.correct, v.total)])) };
};
const MyProgress = ({ st, onNav, onReviewMisses, onOpenModule }) => {
  const user = getUser();
  const domains = Object.keys(MODULES);
  const pre = st.pretestScores ? scoreSummary(st.pretestScores) : null;
  const post = st.postScores ? scoreSummary(st.postScores) : null;
  const latest = post || pre;
  const crDone = Object.keys(st.crScored || {}).length;
  const quizzes = st.quizHistory || [];
  const masteredIn = (d) => Object.values(st.conceptProgress?.[d] || {}).filter(p => p?.rating === 'got-it').length;
  const started = !!(pre || st.completedModules.length || quizzes.length || crDone);
  const readiness = latest ? Object.keys(SUBTESTS).map(k => ({ k, label: SUBTESTS[k].label, roman: SUBTESTS[k].roman, pct: latest.subtests[k] ?? 0, ready: (latest.subtests[k] ?? 0) >= 70 })) : [];
  const readyCount = readiness.filter(r => r.ready).length;
  const allReady = latest && readyCount === readiness.length && crDone >= CR_PROMPTS.length;

  return (
    <Page narrow>
      <header style={{ textAlign: 'center', marginBottom: 26 }}>
        <div style={{ fontSize: 44, marginBottom: 6 }}>📊</div>
        <Cap color={T.orange2} mb={8}>Your Study Report</Cap>
        <h2 style={{ fontFamily: T.sans, fontWeight: 800, fontSize: '2rem', color: T.ink, letterSpacing: '-.02em', margin: 0 }}>My Progress</h2>
        {user && <p style={{ fontFamily: T.sans, fontSize: 15, color: T.muted, marginTop: 8 }}>Signed in as <strong style={{ color: T.ink }}>{user}</strong></p>}
      </header>

      {!started && (
        <Card style={{ textAlign: 'center', padding: '34px 24px' }}>
          <p style={{ fontFamily: T.sans, fontSize: 16, color: T.ink, margin: '0 0 6px', fontWeight: 700 }}>No study data yet</p>
          <p style={{ fontFamily: T.sans, fontSize: 14, color: T.muted, margin: '0 0 20px', lineHeight: 1.55 }}>Take the diagnostic pretest and this page becomes your personal report — readiness by competency, module mastery, and quiz history.</p>
          <Btn onClick={() => onNav('pretest')} variant="accent" style={{ padding: '13px 30px' }}>Begin the Pretest →</Btn>
        </Card>
      )}

      {started && <ReadinessProjection attempts={st.attempts || []} />}

      {latest && (
        <Card style={{ marginBottom: 18, background: allReady ? 'var(--green-bg)' : undefined }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10, marginBottom: 14, flexWrap: 'wrap' }}>
            <Cap color={allReady ? T.green : T.orange2}>Exam Readiness {post ? '· from your post-test' : '· from your pretest'}</Cap>
            <Pill color={allReady ? T.green : T.orange2} bg={allReady ? 'var(--green-bg)' : undefined}>{allReady ? '✓ Ready' : `${readyCount} of ${readiness.length} competencies ready`}</Pill>
          </div>
          {readiness.map(r => (
            <ProgressRow key={r.k} value={r.pct} color={r.ready ? T.green : T.red}
              label={`${WELCOME.subareaWord} ${r.roman} · ${r.label}${pre && post ? ` (${pre.subtests[r.k] ?? 0}% → ${post.subtests[r.k] ?? 0}%)` : ''}`} />
          ))}
          <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10, marginTop: 12, paddingTop: 12, borderTop: `1px solid ${T.hairline}`, fontFamily: T.sans, fontSize: 14, flexWrap: 'wrap' }}>
            <span style={{ color: T.muted }}>Written assignments self-scored</span>
            <strong style={{ color: crDone >= CR_PROMPTS.length ? T.green : T.ink }}>{crDone} of {CR_PROMPTS.length}{crDone < CR_PROMPTS.length ? ' — keep drilling' : ' ✓'}</strong>
          </div>
          {pre && post && (
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10, marginTop: 8, fontFamily: T.sans, fontSize: 14 }}>
              <span style={{ color: T.muted }}>Overall growth</span>
              <strong style={{ color: post.overallPct - pre.overallPct >= 0 ? T.green : T.red }}>{pre.overallPct}% → {post.overallPct}% ({post.overallPct - pre.overallPct > 0 ? '+' : ''}{post.overallPct - pre.overallPct}%)</strong>
            </div>
          )}
        </Card>
      )}

      {started && <DomainHeatMap domainHistory={st.domainHistory} onOpenModule={onOpenModule} />}
      {started && <MissBankCard missBank={st.missBank} onReview={onReviewMisses} />}

      {started && (
        <Card style={{ marginBottom: 18 }}>
          <Cap color={T.orange2} mb={12}>Study Modules</Cap>
          <ProgressRow value={pct(st.completedModules.length, domains.length)} label={`${st.completedModules.length} of ${domains.length} modules completed`} color={T.orange} />
          <div style={{ marginTop: 6 }}>
            {domains.map(d => {
              const done = st.completedModules.includes(d);
              const score = st.moduleScores?.[d];
              const mastered = masteredIn(d);
              const total = MODULES[d]?.concepts?.length || 0;
              return (
                <div key={d} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10, padding: '7px 0', borderBottom: `1px solid ${T.hairline}`, fontFamily: T.sans, fontSize: 13.5 }}>
                  <span style={{ color: T.ink, fontWeight: 600, flex: 1 }}>{MODULES[d]?.icon} {d}</span>
                  <span style={{ color: T.muted, whiteSpace: 'nowrap' }}>{mastered}/{total} mastered</span>
                  {done
                    ? <Pill color={T.green} bg={'var(--green-bg)'}>✓ {score != null ? `${score}%` : 'done'}</Pill>
                    : <Pill color={T.muted} bg={'var(--surface-2)'}>{mastered > 0 ? 'in progress' : 'not started'}</Pill>}
                </div>
              );
            })}
          </div>
        </Card>
      )}

      {quizzes.length > 0 && (
        <Card style={{ marginBottom: 18 }}>
          <Cap color={T.orange2} mb={12}>Quick-Quiz History</Cap>
          {quizzes.slice(-8).reverse().map((q, i) => (
            <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10, padding: '7px 0', borderBottom: `1px solid ${T.hairline}`, fontFamily: T.sans, fontSize: 13.5 }}>
              <span style={{ color: T.ink, fontWeight: 600, flex: 1 }}>{q.domain}</span>
              <span style={{ color: T.muted, whiteSpace: 'nowrap' }}>{q.ts ? new Date(q.ts).toLocaleDateString() : ''} · {q.len} Q</span>
              <strong style={{ color: q.pct >= 70 ? T.green : T.red, fontVariantNumeric: 'tabular-nums' }}>{q.pct}%</strong>
            </div>
          ))}
        </Card>
      )}

      {started && (
        <p style={{ fontFamily: T.sans, fontSize: 12, color: T.muted, textAlign: 'center', lineHeight: 1.6, margin: 0 }}>
          Progress is saved on this device and browser. Study milestones may also be shared with your instructor to support your preparation.
        </p>
      )}
    </Page>
  );
};

// ─── APP ROOT ──────────────────────────────────────────────
const STORAGE_KEY = 'math-cst-222-state-v2';
const OLD_STORAGE_KEYS = ['math-cst-222-state-v1'];
// fields that survive page reload (skip transient quiz session + reset confirmation)
const PERSIST_FIELDS = ['phase', 'qIndex', 'answers', 'pretestScores', 'pretestAnswers', 'posttestAnswers', 'postScores', 'posttestStarted', 'completedModules', 'conceptProgress', 'moduleScores', 'quizHistory', 'crScored', 'crPromptId', 'theme', 'attempts', 'domainHistory', 'missBank'];
// transient phases can't resume after a reload (their session state isn't
// persisted) — send the user to the nearest hub instead of a crash/blank page
const PHASE_FALLBACK = { module: 'modules', quizRun: 'quizPicker', quizDone: 'quizPicker', reviewMisses: 'progress' };

export default function App() {
  const QUIZ_POOL = useMemo(() => buildQuizPool(), []);
  const [st, setSt] = useState(() => {
    const base = { ...INITIAL_STATE, posttestStarted: false, confirmReset: false, pretestAnswers: {}, posttestAnswers: {} };
    try { OLD_STORAGE_KEYS.forEach(k => localStorage.removeItem(k)); } catch {}
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const saved = JSON.parse(raw);
        // only restore the persisted fields; ignore stale transient state
        const restored = {};
        for (const k of PERSIST_FIELDS) if (k in saved) restored[k] = saved[k];
        if (PHASE_FALLBACK[restored.phase]) restored.phase = PHASE_FALLBACK[restored.phase];
        if (['results', 'modules', 'posttest'].includes(restored.phase) && !restored.pretestScores) restored.phase = 'welcome';
        if (restored.phase === 'comparison' && !restored.postScores) restored.phase = restored.pretestScores ? 'results' : 'welcome';
        // Backfill (one-time): older saves have no missBank/domainHistory/attempts.
        // Seed them from the per-question answers that ARE recoverable from the
        // stored state (pretest/posttest answers + quizHistory pcts); anything
        // not recoverable simply starts empty — never fabricated.
        if (!restored.missBank && !restored.domainHistory) {
          let dh = {}, mb = {}; const attempts = [];
          const seed = (qs, ans, kind) => {
            const events = qs.map((q, i) => ({ q, correct: ans[i] === q.c })).filter((_, i) => ans[i] !== undefined);
            if (events.length === 0) return;
            const r = applyAnswerEvents(dh, mb, events); dh = r.domainHistory; mb = r.missBank;
            attempts.push({ kind, pct: pct(events.filter(e => e.correct).length, events.length), bySubtest: bySubtestPct(qs, ans), ts: null });
          };
          if (restored.pretestScores && restored.pretestAnswers) seed(PRETEST, restored.pretestAnswers, 'pretest');
          (restored.quizHistory || []).forEach(h => {
            const sk = DOMAIN_SUBTEST[h.domain];
            attempts.push({ kind: 'quiz', pct: h.pct, bySubtest: sk ? { [sk]: h.pct } : {}, ts: h.ts || null });
          });
          if (restored.postScores && restored.posttestAnswers) seed(POSTTEST, restored.posttestAnswers, 'posttest');
          restored.domainHistory = dh; restored.missBank = mb; restored.attempts = attempts.slice(-ATTEMPT_CAP);
        }
        return { ...base, ...restored };
      }
    } catch {}
    return base;
  });
  const up = (patch) => setSt(p => ({ ...p, ...patch }));
  // persist milestone state on every change
  useEffect(() => {
    try {
      const persist = {};
      for (const k of PERSIST_FIELDS) if (k in st) persist[k] = st[k];
      localStorage.setItem(STORAGE_KEY, JSON.stringify(persist));
    } catch {}
  }, [st]);
  // reflect light/dark theme onto <html data-theme> so the CSS variables flip
  useEffect(() => { document.documentElement.dataset.theme = st.theme || 'light'; }, [st.theme]);
  const weak = st.pretestScores ? Object.entries(st.pretestScores.domains).filter(([, v]) => pct(v.correct, v.total) < 70).map(([d]) => d) : [];
  const handleNav = (id) => {
    const m = {
      welcome:    () => up({ phase: 'welcome',    confirmReset: false }),
      flashcards: () => up({ phase: 'flashcards', confirmReset: false }),
      quiz:       () => up({ phase: 'quizPicker', confirmReset: false, quizDomain: null, quizQs: null, quizIdx: 0, quizAnswers: {} }),
      // restore the saved pretest/posttest answers so re-entering doesn't show the OTHER exam's selections
      pretest:    () => up({ phase: 'pretest',    confirmReset: false, answers: { ...(st.pretestAnswers || {}) }, qIndex: 0 }),
      cresponse:  () => up({ phase: 'cresponse',  confirmReset: false }),
      progress:   () => up({ phase: 'progress',   confirmReset: false }),
      results:    () => st.pretestScores && up({ phase: 'results',    confirmReset: false }),
      modules:    () => up({ phase: 'modules',    confirmReset: false }),
      posttest:   () => st.pretestScores && up({ phase: 'posttest',   confirmReset: false, answers: { ...(st.posttestAnswers || {}) }, qIndex: 0, posttestStarted: !!st.posttestStarted || !!st.postScores }),
      comparison: () => st.postScores    && up({ phase: 'comparison', confirmReset: false }),
    };
    m[id]?.();
  };
  const nav = <NavBar st={st} onNav={handleNav}
    onReset={() => up({ confirmReset: true })}
    onConfirmReset={() => {
      try { localStorage.removeItem(STORAGE_KEY); } catch {}
      setSt({ ...INITIAL_STATE, posttestStarted: false, confirmReset: false, pretestAnswers: {}, posttestAnswers: {} });
    }}
    onCancelReset={() => up({ confirmReset: false })}
    onToggleTheme={() => up({ theme: st.theme === 'dark' ? 'light' : 'dark' })} />;

  if (st.phase === 'welcome')    return <Shell nav={nav}><Welcome onStart={() => up({ phase: 'pretest', qIndex: 0, answers: {}, pretestAnswers: {} })} /></Shell>;
  if (st.phase === 'flashcards') return <Shell nav={nav}><Flashcards st={st} up={up} /></Shell>;
  if (st.phase === 'cresponse')  return <Shell nav={nav}><ConstructedResponse st={st} up={up} /></Shell>;
  if (st.phase === 'progress')   return <Shell nav={nav}><MyProgress st={st} onNav={handleNav}
    onReviewMisses={() => up({ phase: 'reviewMisses' })}
    onOpenModule={(d) => up({ phase: 'module', activeModule: d, modPhase: 'content', modPQIndex: 0, modPAnswers: {} })} /></Shell>;
  if (st.phase === 'reviewMisses') return <Shell nav={nav}><ReviewMisses st={st} up={up} onExit={() => up({ phase: 'progress' })} /></Shell>;
  if (st.phase === 'quizPicker') return <Shell nav={nav}><QuizPicker pool={QUIZ_POOL} onStart={(domain, len, qs) => up({ phase: 'quizRun', quizDomain: domain, quizLen: len, quizQs: qs, quizIdx: 0, quizAnswers: {} })} /></Shell>;
  if (st.phase === 'quizRun' && st.quizQs) return <Shell nav={nav}><QuestionScreen questions={st.quizQs} answers={st.quizAnswers} qIndex={st.quizIdx} onAnswer={(i, a) => up({ quizAnswers: { ...st.quizAnswers, [i]: a } })} onNav={(d) => up({ quizIdx: Math.max(0, Math.min(st.quizQs.length - 1, st.quizIdx + d)) })} onSubmit={() => { const correct = st.quizQs.filter((q, i) => st.quizAnswers[i] === q.c).length; const p = pct(correct, st.quizQs.length); const events = st.quizQs.map((q, i) => ({ q, correct: st.quizAnswers[i] === q.c })); const rec = applyAnswerEvents(st.domainHistory, st.missBank, events); const missedCount = events.filter(e => !e.correct).length; const sk = DOMAIN_SUBTEST[st.quizDomain]; track('quiz_completed', { domain: st.quizDomain, len: st.quizQs.length, pct: p, byDomain: byDomainPct(st.quizQs, st.quizAnswers), missedCount }); up({ phase: 'quizDone', ...rec, attempts: [...(st.attempts || []), { kind: 'quiz', pct: p, bySubtest: sk ? { [sk]: p } : {}, ts: new Date().toISOString() }].slice(-ATTEMPT_CAP), quizHistory: [...(st.quizHistory || []), { domain: st.quizDomain, len: st.quizQs.length, pct: p, ts: new Date().toISOString() }].slice(-30) }); }} phase={`${st.quizDomain} Quiz`} /></Shell>;
  if (st.phase === 'quizDone' && st.quizQs) return <Shell nav={nav}><QuizResults domain={st.quizDomain} qs={st.quizQs} answers={st.quizAnswers} onRetry={() => up({ phase: 'quizRun', quizQs: shuffle(st.quizQs), quizIdx: 0, quizAnswers: {} })} onPick={() => up({ phase: 'quizPicker', quizDomain: null, quizQs: null, quizIdx: 0, quizAnswers: {} })} /></Shell>;
  if (st.phase === 'pretest')    return <Shell nav={nav}><QuestionScreen questions={PRETEST} answers={st.answers} qIndex={st.qIndex} onAnswer={(i, a) => { const next = { ...st.answers, [i]: a }; up({ answers: next, pretestAnswers: next }); }} onNav={(d) => up({ qIndex: Math.max(0, Math.min(PRETEST.length - 1, st.qIndex + d)) })} onSubmit={() => { const s = calcScores(PRETEST, st.answers); const events = PRETEST.map((q, i) => ({ q, correct: st.answers[i] === q.c })); const rec = applyAnswerEvents(st.domainHistory, st.missBank, events); const sum = scoreSummary(s); up({ phase: 'results', pretestScores: s, pretestAnswers: { ...st.answers }, ...rec, attempts: [...(st.attempts || []), { kind: 'pretest', pct: sum.overallPct, bySubtest: bySubtestPct(PRETEST, st.answers), ts: new Date().toISOString() }].slice(-ATTEMPT_CAP) }); track('pretest_completed', { ...sum, byDomain: byDomainPct(PRETEST, st.answers), weak: Object.entries(s.domains).filter(([, v]) => pct(v.correct, v.total) < 70).map(([d]) => d) }); }} phase="Pretest" /></Shell>;
  // when no domains are flagged, the CTA reads "Proceed to the Post-Test" — route accordingly
  if (st.phase === 'results')    return <Shell nav={nav}><Results scores={st.pretestScores} weakDomains={weak} sourceQuestions={PRETEST} sourceAnswers={st.pretestAnswers} onContinue={() => up(weak.length > 0 ? { phase: 'modules' } : { phase: 'posttest', posttestStarted: false })} /></Shell>;
  if (st.phase === 'modules')    return <Shell nav={nav}><ModuleHub domains={[...weak, ...Object.keys(MODULES).filter(d => !weak.includes(d))]} weakDomains={weak} completedModules={st.completedModules} onSelect={(d) => up({ phase: 'module', activeModule: d, modPhase: 'content', modPQIndex: 0, modPAnswers: {} })} onSkip={() => up({ phase: 'posttest', posttestStarted: false })} hasPretest={!!st.pretestScores} onPretest={() => handleNav('pretest')} /></Shell>;
  if (st.phase === 'module')     return <Shell nav={nav}><LearningModule domain={st.activeModule} phase={st.modPhase} pqIndex={st.modPQIndex} pAnswers={st.modPAnswers} conceptProgress={st.conceptProgress} onConceptView={(idx) => setSt(p => { const dom = p.activeModule; const cur = p.conceptProgress?.[dom] || {}; if (cur[idx]?.viewed) return p; return { ...p, conceptProgress: { ...p.conceptProgress, [dom]: { ...cur, [idx]: { ...(cur[idx] || {}), viewed: true } } } }; })} onConceptRate={(idx, rating) => setSt(p => { const dom = p.activeModule; const cur = p.conceptProgress?.[dom] || {}; return { ...p, conceptProgress: { ...p.conceptProgress, [dom]: { ...cur, [idx]: { ...(cur[idx] || {}), viewed: true, rating } } } }; })} onBack={() => up({ phase: 'modules' })} onStartPractice={() => up({ modPhase: 'practice' })} onPAnswer={(i, a) => { if (i === 'next') { up({ modPQIndex: st.modPQIndex + 1 }); return; } up({ modPAnswers: { ...st.modPAnswers, [i]: a } }); }} onFinish={() => { const dom = st.activeModule; const practice = MODULES[dom]?.practice || []; const score = practice.length ? pct(practice.filter((q, i) => st.modPAnswers[i] === q.c).length, practice.length) : 0; const prog = st.conceptProgress?.[dom] || {}; track('module_completed', { domain: dom, practicePct: score, mastered: Object.values(prog).filter(p => p?.rating === 'got-it').length, concepts: (MODULES[dom]?.concepts || []).length }); up({ phase: 'modules', completedModules: [...new Set([...st.completedModules, dom])], moduleScores: { ...st.moduleScores, [dom]: score } }); }} /></Shell>;
  if (st.phase === 'posttest')   return <Shell nav={nav}>{!st.posttestStarted ? (
    <Page narrow>
      <div className="fade-up fade-up-1" style={{ textAlign: 'center', padding: '56px 0' }}>
        <div style={{ fontSize: 46, marginBottom: 10 }}>🏁</div>
        <Cap color={T.orange2} mb={10}>The Final Examination</Cap>
        <h2 style={{ fontFamily: T.sans, fontWeight: 800, fontSize: 'clamp(2.2rem, 5vw, 3rem)', color: T.ink, letterSpacing: '-.025em', margin: '0 0 16px' }}>The Post-Test</h2>
        <p style={{ fontFamily: T.sans, fontSize: 17, color: T.muted, lineHeight: 1.55, maxWidth: 540, margin: '0 auto 32px' }}>{POSTTEST.length} {WELCOME.posttestIntro}</p>
        <Btn onClick={() => up({ posttestStarted: true, answers: {}, posttestAnswers: {}, qIndex: 0 })} variant="accent" style={{ padding: '16px 44px', fontSize: 16 }}>Begin the Post-Test <span className="cta-arrow">→</span></Btn>
      </div>
    </Page>
  ) : (
    <QuestionScreen questions={POSTTEST} answers={st.answers} qIndex={st.qIndex} onAnswer={(i, a) => { const next = { ...st.answers, [i]: a }; up({ answers: next, posttestAnswers: next }); }} onNav={(d) => up({ qIndex: Math.max(0, Math.min(POSTTEST.length - 1, st.qIndex + d)) })} onSubmit={() => { const s = calcScores(POSTTEST, st.answers); const events = POSTTEST.map((q, i) => ({ q, correct: st.answers[i] === q.c })); const rec = applyAnswerEvents(st.domainHistory, st.missBank, events); const sum = scoreSummary(s); up({ phase: 'comparison', postScores: s, posttestAnswers: { ...st.answers }, ...rec, attempts: [...(st.attempts || []), { kind: 'posttest', pct: sum.overallPct, bySubtest: bySubtestPct(POSTTEST, st.answers), ts: new Date().toISOString() }].slice(-ATTEMPT_CAP) }); const pre = st.pretestScores ? scoreSummary(st.pretestScores).overallPct : null; track('posttest_completed', { ...sum, byDomain: byDomainPct(POSTTEST, st.answers), prePct: pre, growth: pre == null ? null : sum.overallPct - pre }); }} phase="Post-Test" />
  )}</Shell>;
  if (st.phase === 'comparison') return <Shell nav={nav}><Results scores={st.postScores} weakDomains={[]} pretestScores={st.pretestScores} isPost={true} sourceQuestions={POSTTEST} sourceAnswers={st.posttestAnswers} onContinue={() => {
    try { localStorage.removeItem(STORAGE_KEY); } catch {}
    setSt({ ...INITIAL_STATE, posttestStarted: false, confirmReset: false, pretestAnswers: {}, posttestAnswers: {} });
  }} /></Shell>;
  // unknown phase (e.g. stale persisted value) — land on home, never a blank page
  return <Shell nav={nav}><Welcome onStart={() => up({ phase: 'pretest', qIndex: 0, answers: {}, pretestAnswers: {} })} /></Shell>;
}
