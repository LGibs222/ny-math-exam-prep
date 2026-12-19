// Practice bank for Part Two: Mathematics (222). Keyed by MODULES domain.
// These items feed the Practice quiz pool and the My Misses bank; the short
// end-of-module check stays in MODULES[domain].practice in App.jsx.
// Item shape: q = stem, a = four options, c = index of the key, r = rationale.
// Run `node scripts/check-bank.cjs` after editing.
export const PRACTICE_BANK = {
  "Number Sense & Operations": [
    {
      "q": "In the number 4.726, what is the value of the digit 2?",
      "a": [
        "0.2",
        "0.02",
        "0.002",
        "20"
      ],
      "c": 1,
      "r": "The 2 sits in the hundredths place, the second place to the right of the decimal point, so its value is 2 hundredths, or 0.02. The strongest distractor, 0.2, names the tenths place, which is held by the 7; 0.002 is the value the digit would have one place farther right, and 20 ignores the decimal point entirely."
    },
    {
      "q": "The value of the digit 7 in 0.7 is how many times as great as the value of the digit 7 in 0.007?",
      "a": [
        "10",
        "1/100",
        "100",
        "1,000"
      ],
      "c": 2,
      "r": "Divide the actual values: 0.7 ÷ 0.007 = 100. Each move one place to the left multiplies a digit's value by 10, and tenths are two places to the left of thousandths, so the factor is 10 × 10. The strongest distractor, 1,000, comes from reading 'thousandths' and assuming a factor of one thousand; 1/100 reverses the comparison, and 10 counts only one place."
    },
    {
      "q": "Which expression shows 60,407.05 in expanded form?",
      "a": [
        "6 × 10,000 + 4 × 100 + 7 × 1 + 5 × (1/100)",
        "6 × 10,000 + 4 × 1,000 + 7 × 1 + 5 × (1/100)",
        "6 × 10,000 + 4 × 100 + 7 × 1 + 5 × (1/10)",
        "6 × 1,000 + 4 × 100 + 7 × 10 + 5 × (1/100)"
      ],
      "c": 0,
      "r": "The 6 is in the ten-thousands place, the 4 in the hundreds place, the 7 in the ones place, and the 5 in the hundredths place; the zeros hold the thousands, tens, and tenths places. The strongest distractor writes 5 × (1/10), overlooking the zero in the tenths place. The other options misplace the 4 in the thousands place or shift every whole-number digit one place to the right."
    },
    {
      "q": "A town's population is 2,749,612. What is the population rounded to the nearest hundred thousand?",
      "a": [
        "2,750,000",
        "2,800,000",
        "3,000,000",
        "2,700,000"
      ],
      "c": 3,
      "r": "To round to the hundred-thousands place, look only at the digit to its right, the 4 in the ten-thousands place. Because 4 is less than 5, the 7 stays and the result is 2,700,000. The strongest distractor, 2,800,000, comes from chain rounding (rounding to 2,750,000 first and then rounding again), which is not valid. 2,750,000 rounds to the nearest ten thousand, and 3,000,000 rounds to the nearest million."
    },
    {
      "q": "A student computes 25 × 37 × 4 by first finding 25 × 4 = 100 and then multiplying 100 × 37. Which properties justify the student's strategy?",
      "a": [
        "The commutative and associative properties of multiplication",
        "The distributive property of multiplication over addition",
        "The identity and inverse properties of multiplication",
        "The associative property of addition and the zero property"
      ],
      "c": 0,
      "r": "The student changed the order of the factors (commutative) and changed which factors were grouped together (associative) to create the friendly product 25 × 4. The strongest distractor is the distributive property, which would apply only if a factor had been broken into a sum, as in 25 × (30 + 7). No identity, inverse, or zero property is used in this strategy."
    },
    {
      "q": "Which equation illustrates the associative property of addition?",
      "a": [
        "3 + 8 = 8 + 3",
        "3(8 + 2) = 24 + 6",
        "(3 + 8) + 2 = 3 + (8 + 2)",
        "8 + 0 = 8"
      ],
      "c": 2,
      "r": "The associative property keeps the addends in the same order and changes only the grouping, which is what moving the parentheses shows. The strongest distractor, 3 + 8 = 8 + 3, changes the order instead and illustrates the commutative property. 3(8 + 2) = 24 + 6 is the distributive property, and 8 + 0 = 8 is the additive identity."
    },
    {
      "q": "Evaluate: 5 + 3 × (8 - 2)² ÷ 4",
      "a": [
        "14",
        "72",
        "86",
        "32"
      ],
      "c": 3,
      "r": "Parentheses first: 8 - 2 = 6. Then the exponent: 6² = 36. Multiplication and division from left to right: 3 × 36 = 108, and 108 ÷ 4 = 27. Finally 5 + 27 = 32. The strongest distractor, 72, adds 5 + 3 before multiplying. The answer 14 treats 6² as 6 × 2, and 86 multiplies 3 × 6 before applying the exponent."
    },
    {
      "q": "A student evaluates 20 - 8 + 4 and gets 8. Which error did the student most likely make?",
      "a": [
        "The student subtracted 20 from 8 and then added 4.",
        "The student added 8 + 4 first and then subtracted the sum from 20.",
        "The student worked from left to right instead of adding first.",
        "The student multiplied 8 × 4 before subtracting from 20."
      ],
      "c": 1,
      "r": "Addition and subtraction share one rank and are performed from left to right: 20 - 8 = 12, then 12 + 4 = 16. An answer of 8 comes from computing 8 + 4 = 12 first and then 20 - 12, usually because a mnemonic such as PEMDAS is read as 'addition before subtraction.' The strongest distractor describes working from left to right as the error, but that is the correct procedure and yields 16."
    },
    {
      "q": "One city bus leaves the station every 12 minutes and another leaves every 18 minutes. Both buses leave together at 8:00 a.m. At what time will they next leave the station together?",
      "a": [
        "8:06 a.m.",
        "8:30 a.m.",
        "8:36 a.m.",
        "11:36 a.m."
      ],
      "c": 2,
      "r": "Repeating cycles align again at the least common multiple. Since 12 = 2² × 3 and 18 = 2 × 3², the LCM is 2² × 3² = 36, so the buses next leave together at 8:36 a.m. The strongest distractor, 8:06 a.m., uses the greatest common factor (6) instead of the LCM. 8:30 a.m. adds the two intervals, and 11:36 a.m. uses the product 12 × 18 = 216 minutes, which is a common multiple but not the least one."
    },
    {
      "q": "Which list contains only prime numbers?",
      "a": [
        "2, 31, 47, 53",
        "1, 13, 29, 41",
        "5, 19, 51, 67",
        "3, 17, 57, 71"
      ],
      "c": 0,
      "r": "A prime number has exactly two distinct factors, 1 and itself, and 2, 31, 47, and 53 all meet that definition; 2 is the only even prime. The strongest distractor includes 1, which has only one factor and is therefore neither prime nor composite. The other lists each hide a composite number that looks prime: 51 = 3 × 17 and 57 = 3 × 19."
    },
    {
      "q": "How many positive whole-number factors does 72 have?",
      "a": [
        "6",
        "10",
        "12",
        "14"
      ],
      "c": 2,
      "r": "The factor pairs of 72 are 1 × 72, 2 × 36, 3 × 24, 4 × 18, 6 × 12, and 8 × 9, for 12 factors in all. The prime factorization confirms it: 72 = 2³ × 3², and (3 + 1)(2 + 1) = 12. The strongest distractor, 6, counts the factor pairs rather than the individual factors. The answers 10 and 14 come from missing a pair or counting one twice."
    },
    {
      "q": "A teacher asks students to estimate 4,872 × 61 by rounding each factor to its greatest place value. Which estimate results?",
      "a": [
        "30,000",
        "300,000",
        "240,000",
        "3,000,000"
      ],
      "c": 1,
      "r": "Rounding to the greatest place value gives 5,000 × 60 = 300,000. The strongest distractor, 240,000, comes from front-end estimation, which truncates 4,872 to 4,000 instead of rounding it up to 5,000. The answers 30,000 and 3,000,000 use the right leading digits but miscount the zeros in the product."
    },
    {
      "q": "To compute 503 - 198 mentally, a student adds 2 to both numbers and finds 505 - 200 = 305. Why does this strategy give the exact answer?",
      "a": [
        "Subtraction is commutative, so the numbers can be adjusted in any order.",
        "Adding to one number and subtracting from the other keeps a difference the same.",
        "Rounding both numbers up always produces a close estimate of the difference.",
        "Adding the same amount to both numbers keeps the difference between them the same."
      ],
      "c": 3,
      "r": "A difference is the distance between two numbers, and shifting both numbers by the same amount leaves that distance unchanged, so 503 - 198 = 505 - 200 exactly. The strongest distractor describes the compensation rule for addition (add to one addend, subtract from the other), which would change a difference by 4 here. Subtraction is not commutative, and the result is exact, not an estimate."
    },
    {
      "q": "When a student uses the standard algorithm to multiply 34 × 26, the second row of the work shows 680. What does 680 represent?",
      "a": [
        "20 × 34",
        "6 × 34",
        "2 × 34",
        "20 × 30"
      ],
      "c": 0,
      "r": "The algorithm records two partial products: 6 × 34 = 204 in the first row and 20 × 34 = 680 in the second, because the 2 in 26 stands for 2 tens. The strongest distractor, 2 × 34, is how the step is often spoken aloud, but 2 × 34 is only 68; the zero in 680 shows the factor is 20. 6 × 34 is the first row, and 20 × 30 = 600 is only part of the second."
    },
    {
      "q": "A student's work shows 23 × 4 = 812, 36 × 2 = 612, and 45 × 3 = 1215. If the student uses the same procedure, what will the student write for 27 × 5?",
      "a": [
        "135",
        "105",
        "125",
        "1035"
      ],
      "c": 3,
      "r": "The student multiplies each place separately and writes both products side by side without regrouping: for 23 × 4, 3 × 4 = 12 and 2 × 4 = 8 become '812.' Applied to 27 × 5, 7 × 5 = 35 and 2 × 5 = 10 are written as '1035.' The strongest distractor, 135, is the correct product, which this student's procedure would not produce. The answers 105 and 125 reflect dropping or miscounting a regrouped ten, a different error from the one in the samples."
    },
    {
      "q": "A school is taking 218 students on a field trip. Each bus holds 45 students. What is the fewest number of buses the school needs?",
      "a": [
        "4 buses",
        "5 buses",
        "4.8 buses",
        "38 buses"
      ],
      "c": 1,
      "r": "218 ÷ 45 = 4 with a remainder of 38. The 38 remaining students still need a bus, so the context requires rounding the quotient up to 5. The strongest distractor, 4 buses, drops the remainder and leaves 38 students behind. A decimal number of buses does not fit the situation, and 38 is the remainder, not the quotient."
    }
  ],
  "Ratios & Proportional Relationships": [
    {
      "q": "Which ratio is equivalent to 12:18?",
      "a": [
        "14:20",
        "10:15",
        "6:12",
        "24:30"
      ],
      "c": 1,
      "r": "Dividing both terms of 12:18 by 6 gives 2:3, and 10:15 also simplifies to 2:3. The strongest distractor, 14:20, adds 2 to both terms; adding the same number to both parts does not preserve a ratio (14:20 = 7:10). 24:30 adds 12 to both terms, and 6:12 halves only the first term."
    },
    {
      "q": "Four stores sell the same brand of juice in different sizes. Which store offers the lowest price per ounce?",
      "a": [
        "12 ounces for $3.00",
        "8 ounces for $2.08",
        "20 ounces for $4.60",
        "32 ounces for $7.68"
      ],
      "c": 2,
      "r": "Divide price by ounces to find each unit rate: $3.00 ÷ 12 = $0.25, $2.08 ÷ 8 = $0.26, $4.60 ÷ 20 = $0.23, and $7.68 ÷ 32 = $0.24 per ounce. The 20-ounce size is lowest at $0.23. The strongest distractor is the 32-ounce size, chosen on the assumption that the largest container is always the best buy; the 8-ounce size has the lowest total price but the highest unit price."
    },
    {
      "q": "A printer prints 45 pages in 2.5 minutes. At this rate, how many pages will it print in 8 minutes?",
      "a": [
        "50.5 pages",
        "112.5 pages",
        "360 pages",
        "144 pages"
      ],
      "c": 3,
      "r": "The unit rate is 45 ÷ 2.5 = 18 pages per minute, and 18 × 8 = 144 pages. The strongest distractor, 360 pages, multiplies 45 × 8 as if 45 were the number of pages printed in one minute. 112.5 multiplies the two given numbers, and 50.5 reasons additively (5.5 more minutes, so 5.5 more pages) instead of multiplicatively."
    },
    {
      "q": "Which situation describes a proportional relationship between the two quantities?",
      "a": [
        "A babysitter earns $14 for each hour worked.",
        "A gym charges a $25 sign-up fee plus $10 per month.",
        "A plant is 3 cm tall and grows 2 cm each week.",
        "A streaming service charges $40 for any number of movies watched."
      ],
      "c": 0,
      "r": "Earnings of $14 per hour follow y = 14x: the ratio of pay to hours is always 14, and zero hours means zero pay. The strongest distractor is the gym membership, which has a constant rate of change but starts at $25, so it is linear and not proportional. The plant also has a nonzero starting value, and the flat streaming charge does not change with the number of movies at all."
    },
    {
      "q": "The variable y is proportional to x, and y = 21 when x = 6. What is the value of y when x = 10?",
      "a": [
        "25",
        "35",
        "12.6",
        "31.5"
      ],
      "c": 1,
      "r": "The constant of proportionality is 21 ÷ 6 = 3.5, so y = 3.5 × 10 = 35. The strongest distractor, 25, reasons additively: x increased by 4, so y is increased by 4. The answer 12.6 sets up an inverse relationship (21 × 6 ÷ 10), and 31.5 rounds the scale factor 10/6 down to 1.5."
    },
    {
      "q": "A student answered 18 of the 45 items on a test incorrectly. What percent of the items did the student answer correctly?",
      "a": [
        "40%",
        "27%",
        "60%",
        "67%"
      ],
      "c": 2,
      "r": "The student answered 45 - 18 = 27 items correctly, and 27 ÷ 45 = 0.60 = 60%. The strongest distractor, 40%, is the percent answered incorrectly (18 ÷ 45), which answers a different question than the one asked. 27% reports the number correct as if it were a percent, and 67% divides 18 by 27, comparing part to part."
    },
    {
      "q": "A store raises the price of a coat by 20%. A month later, the store reduces the new price by 20%. How does the final price compare with the original price?",
      "a": [
        "The final price is the same as the original price.",
        "The final price is 4% higher than the original price.",
        "The final price is 20% lower than the original price.",
        "The final price is 4% lower than the original price."
      ],
      "c": 3,
      "r": "Successive percent changes multiply: 1.20 × 0.80 = 0.96, so the final price is 96% of the original, a 4% decrease. On a $100 coat, the price rises to $120 and then falls by $24 to $96. The strongest distractor says the two changes cancel, but the 20% decrease is taken from a larger base than the 20% increase, so it removes more dollars than were added."
    },
    {
      "q": "A savings account pays 3.5% simple annual interest. How much interest does a deposit of $1,200 earn in 4 years?",
      "a": [
        "$42",
        "$168",
        "$1,368",
        "$16,800"
      ],
      "c": 1,
      "r": "Simple interest is principal × rate × time: 1,200 × 0.035 × 4 = $168. The strongest distractor, $1,368, is the account balance after 4 years (principal plus interest), not the interest earned. $42 is the interest for a single year, and $16,800 uses 3.5 instead of 0.035, failing to convert the percent to a decimal."
    },
    {
      "q": "What is the slope of the line that passes through the points (2, 3) and (6, 11)?",
      "a": [
        "2",
        "1/2",
        "7/4",
        "8"
      ],
      "c": 0,
      "r": "Slope is the change in y divided by the change in x: (11 - 3) ÷ (6 - 2) = 8 ÷ 4 = 2. The strongest distractor, 1/2, inverts the ratio, dividing the change in x by the change in y. The answer 7/4 adds the coordinates instead of subtracting, and 8 reports only the change in y."
    },
    {
      "q": "A student estimates that a desk is 46 centimeters wide. The actual width is 50 centimeters. What is the percent error of the estimate?",
      "a": [
        "4%",
        "8.7%",
        "8%",
        "92%"
      ],
      "c": 2,
      "r": "Percent error compares the size of the error with the actual value: |46 - 50| ÷ 50 = 4 ÷ 50 = 8%. The strongest distractor, 8.7%, divides by the estimate (46) instead of the actual value. The answer 4% reports the error in centimeters as a percent, and 92% is the estimate as a percent of the actual width."
    },
    {
      "q": "A salesperson earns $400 per week plus a 6% commission on sales. What does the salesperson earn in a week with $3,500 in sales?",
      "a": [
        "$210",
        "$234",
        "$610",
        "$2,500"
      ],
      "c": 2,
      "r": "The commission is 0.06 × 3,500 = $210, and adding the $400 base pay gives $610. The strongest distractor, $210, is the commission alone and leaves out the base pay. $234 applies the 6% to the sum of the base pay and the sales, and $2,500 uses 0.6 instead of 0.06 for the commission."
    }
  ],
  "Rational & Real Numbers": [
    {
      "q": "Which fraction can be written as a terminating decimal?",
      "a": [
        "5/12",
        "7/40",
        "4/15",
        "9/22"
      ],
      "c": 1,
      "r": "A fraction in lowest terms terminates only when the prime factors of its denominator are 2s and 5s. Since 40 = 2³ × 5, 7/40 terminates (0.175). The strongest distractor, 4/15, has a denominator that contains a 5 but also a 3, so it repeats. The denominators 12 and 22 contain the primes 3 and 11, so those fractions repeat as well."
    },
    {
      "q": "Which list shows three equivalent forms of the same number?",
      "a": [
        "3/8, 0.375, 37.5%",
        "3/8, 0.38, 38%",
        "3/8, 0.375, 3.75%",
        "3/8, 2.67, 267%"
      ],
      "c": 0,
      "r": "Dividing 3 by 8 gives exactly 0.375, and moving the decimal point two places gives 37.5%. The strongest distractor pairs 0.375 with 3.75%, moving the decimal point only one place. The list with 0.38 and 38% uses rounded values, which are close to 3/8 but not equivalent to it, and 2.67 comes from dividing 8 by 3."
    },
    {
      "q": "Evaluate: (-6)(-4) ÷ (-3) - 2",
      "a": [
        "6",
        "-6",
        "10",
        "-10"
      ],
      "c": 3,
      "r": "The product of two negatives is positive: (-6)(-4) = 24. A positive divided by a negative is negative: 24 ÷ (-3) = -8. Then -8 - 2 = -10. The strongest distractor, -6, computes -8 + 2, moving toward zero instead of farther from it. The answer 6 treats the quotient as +8, and 10 drops the negative sign from the final result."
    },
    {
      "q": "A scuba diver is 35 feet below sea level, and a kite is flying 60 feet above sea level directly overhead. What is the vertical distance between the diver and the kite?",
      "a": [
        "25 feet",
        "35 feet",
        "95 feet",
        "60 feet"
      ],
      "c": 2,
      "r": "The diver's elevation is -35 feet, so the distance between the two is 60 - (-35) = 95 feet; the diver is 35 feet from sea level and the kite is another 60 feet beyond it. The strongest distractor, 25 feet, subtracts 35 from 60 as if both were on the same side of zero. The other answers give only one of the two distances from sea level."
    },
    {
      "q": "What is the product (3 × 10⁴)(5 × 10⁻⁷) written in scientific notation?",
      "a": [
        "1.5 × 10⁻²",
        "1.5 × 10⁻³",
        "8 × 10⁻³",
        "1.5 × 10⁻²⁷"
      ],
      "c": 0,
      "r": "Multiply the coefficients and add the exponents: 3 × 5 = 15 and 10⁴ × 10⁻⁷ = 10⁻³, giving 15 × 10⁻³. Scientific notation needs a coefficient from 1 up to 10, so rewrite 15 as 1.5 × 10 to get 1.5 × 10⁻². The strongest distractor, 1.5 × 10⁻³, moves the decimal point in 15 without adjusting the exponent. 8 × 10⁻³ adds the coefficients, and 1.5 × 10⁻²⁷ multiplies the exponents."
    },
    {
      "q": "What is the value of (2³ × 2⁵) ÷ 2⁴?",
      "a": [
        "4",
        "16",
        "2,048",
        "4,096"
      ],
      "c": 1,
      "r": "When powers share a base, multiplying adds exponents and dividing subtracts them: 2³ × 2⁵ = 2⁸, and 2⁸ ÷ 2⁴ = 2⁴ = 16. The strongest distractor, 2,048, multiplies the exponents 3 and 5 to get 2¹⁵ before subtracting 4. The answer 4 divides the exponents (8 ÷ 4 = 2), and 4,096 adds all three exponents."
    },
    {
      "q": "What is the value of 4⁻²?",
      "a": [
        "-16",
        "-8",
        "1/8",
        "1/16"
      ],
      "c": 3,
      "r": "A negative exponent means the reciprocal of the positive power: 4⁻² = 1/4² = 1/16. The strongest distractor, -16, treats the negative exponent as making the result negative. The answer -8 multiplies 4 by -2, and 1/8 takes the reciprocal correctly but computes 4 × 2 instead of 4²."
    },
    {
      "q": "Between which two consecutive whole numbers does √50 lie?",
      "a": [
        "Between 5 and 6",
        "Between 6 and 7",
        "Between 7 and 8",
        "Between 24 and 26"
      ],
      "c": 2,
      "r": "Compare 50 with the nearest perfect squares: 7² = 49 and 8² = 64, so √50 is between 7 and 8, just above 7. The strongest distractor, between 24 and 26, divides 50 by 2, confusing a square root with half of the number. The other intervals come from misremembering the perfect squares 25, 36, and 49."
    },
    {
      "q": "Which of the following numbers is irrational?",
      "a": [
        "22/7",
        "0.272727...",
        "√49",
        "√12"
      ],
      "c": 3,
      "r": "An irrational number cannot be written as a ratio of two integers. √12 = 2√3, and because 12 is not a perfect square its decimal neither terminates nor repeats. The strongest distractor, 22/7, is a familiar approximation of π, but it is itself a ratio of integers and therefore rational. A repeating decimal such as 0.272727... is rational (3/11), and √49 = 7."
    },
    {
      "q": "Which fraction is equal to the repeating decimal 0.363636...?",
      "a": [
        "9/25",
        "4/11",
        "1/3",
        "11/30"
      ],
      "c": 1,
      "r": "Let x = 0.3636.... Then 100x = 36.3636..., and subtracting gives 99x = 36, so x = 36/99 = 4/11. The strongest distractor, 9/25, equals the terminating decimal 0.36 and ignores the repetition. 1/3 is 0.333..., and 11/30 is 0.3666..., in which only the 6 repeats."
    },
    {
      "q": "A cube has a volume of 64 cubic centimeters. What is the length of one edge of the cube?",
      "a": [
        "4 cm",
        "8 cm",
        "16 cm",
        "21 1/3 cm"
      ],
      "c": 0,
      "r": "The edge length is the cube root of the volume: 4 × 4 × 4 = 64, so each edge is 4 cm. The strongest distractor, 8 cm, is the square root of 64, which would be the side of a square with an area of 64. 21 1/3 divides the volume by 3, and 16 divides it by 4."
    }
  ],
  "Algebra & Functions": [
    {
      "q": "The length of a rectangle is 3 centimeters more than twice its width. The perimeter of the rectangle is 54 centimeters. What is the width?",
      "a": [
        "8 cm",
        "8.5 cm",
        "17 cm",
        "19 cm"
      ],
      "c": 0,
      "r": "With width w and length 2w + 3, the perimeter is 2(w + 2w + 3) = 6w + 6 = 54, so w = 8 cm. The length is then 19 cm, and 2(8 + 19) = 54. The strongest distractor, 19 cm, is the length, not the width. 17 cm adds only one length and one width (3w + 3 = 54), and 8.5 cm subtracts 3 instead of 6 before dividing."
    },
    {
      "q": "A pattern is built from square tiles. Figure 1 has 5 tiles, Figure 2 has 8 tiles, and Figure 3 has 11 tiles. If the pattern continues, how many tiles will Figure 20 have?",
      "a": [
        "60",
        "65",
        "62",
        "100"
      ],
      "c": 2,
      "r": "Each figure adds 3 tiles, so the rule is 3n + 2 (check: 3 × 1 + 2 = 5). Figure 20 has 3 × 20 + 2 = 62 tiles. The strongest distractor, 65, adds 3 twenty times to the first figure, but Figure 20 is only 19 steps past Figure 1. The answer 60 omits the constant, and 100 treats the pattern as proportional (5 × 20)."
    },
    {
      "q": "The equation y = 35x + 50 gives the total cost, in dollars, of hiring a plumber for x hours. What does the 50 represent?",
      "a": [
        "The amount the plumber charges for each hour of work",
        "The total cost of hiring the plumber for one hour",
        "The number of hours the plumber works on the job",
        "A one-time charge that does not depend on hours worked"
      ],
      "c": 3,
      "r": "When x = 0, y = 50, so 50 is the starting value (y-intercept): a fixed fee charged no matter how long the job takes. The strongest distractor is the hourly charge, which is the coefficient 35, the rate of change. The cost for one hour is 35 + 50 = 85, and the number of hours is the variable x."
    },
    {
      "q": "Which set of ordered pairs represents y as a function of x?",
      "a": [
        "{(1, 3), (1, 5), (2, 7), (3, 9)}",
        "{(2, 1), (3, 4), (3, 6), (5, 8)}",
        "{(1, 4), (2, 4), (3, 5), (4, 6)}",
        "{(0, 2), (4, 2), (4, -2), (6, 3)}"
      ],
      "c": 2,
      "r": "A function assigns exactly one output to each input. In {(1, 4), (2, 4), (3, 5), (4, 6)} every x-value appears once; two inputs sharing the output 4 is allowed. That repeated output is what makes this option look wrong to candidates who reverse the definition. Each of the other sets pairs one input with two different outputs (x = 1, x = 3, and x = 4, respectively)."
    },
    {
      "q": "Which expression is the factored form of x² - 5x - 14?",
      "a": [
        "(x + 7)(x - 2)",
        "(x - 7)(x - 2)",
        "(x - 7)(x + 2)",
        "(x - 14)(x + 1)"
      ],
      "c": 2,
      "r": "Find two numbers whose product is -14 and whose sum is -5: -7 and 2. So x² - 5x - 14 = (x - 7)(x + 2), and expanding confirms it: x² + 2x - 7x - 14. The strongest distractor, (x + 7)(x - 2), has the right numbers with the signs switched, which gives +5x. (x - 7)(x - 2) produces +14, and (x - 14)(x + 1) produces -13x."
    },
    {
      "q": "What are all the solutions of the equation x² - 9 = 16?",
      "a": [
        "x = 5 only",
        "x = 5 or x = -5",
        "x = 12.5 only",
        "x = 7 or x = -7"
      ],
      "c": 1,
      "r": "Add 9 to both sides to get x² = 25. Both 5 and -5 square to 25, so the equation has two solutions. The strongest distractor, x = 5 only, forgets the negative square root. The answer 12.5 divides 25 by 2 instead of taking a square root, and 7 comes from subtracting 9 from 16."
    },
    {
      "q": "Which expression is equivalent to (3x² - 2x + 5) - (x² + 4x - 1)?",
      "a": [
        "2x² + 2x + 4",
        "4x² + 2x + 4",
        "2x² - 6x + 4",
        "2x² - 6x + 6"
      ],
      "c": 3,
      "r": "Subtracting a polynomial changes the sign of every one of its terms: 3x² - 2x + 5 - x² - 4x + 1 = 2x² - 6x + 6. The strongest distractor, 2x² - 6x + 4, changes the sign of 4x but not of the -1. 2x² + 2x + 4 subtracts only the first term, and 4x² + 2x + 4 adds the polynomials."
    },
    {
      "q": "Adult tickets to a school play cost $8 and child tickets cost $5. A family buys 20 tickets and pays $124 in all. How many adult tickets did the family buy?",
      "a": [
        "8",
        "10",
        "12",
        "15.5"
      ],
      "c": 0,
      "r": "With a adult tickets and 20 - a child tickets, 8a + 5(20 - a) = 124. Then 3a + 100 = 124, so a = 8. Check: 8 × $8 + 12 × $5 = $64 + $60 = $124. The strongest distractor, 12, is the number of child tickets. The answer 10 assumes an even split, and 15.5 divides the total cost by the adult price."
    },
    {
      "q": "If f(x) = 2x² - 3x, what is the value of f(-2)?",
      "a": [
        "2",
        "-14",
        "-2",
        "14"
      ],
      "c": 3,
      "r": "Substitute -2 for x: 2(-2)² - 3(-2) = 2(4) + 6 = 14. The strongest distractor, 2, computes 8 - 6, missing that subtracting 3 × (-2) adds 6. The answer -2 treats (-2)² as -4, and -14 makes both sign errors."
    },
    {
      "q": "Which situation is best modeled by an exponential function?",
      "a": [
        "The number of bacteria in a dish doubles every hour.",
        "A savings balance grows by $50 every month.",
        "A car travels at a steady 60 miles per hour.",
        "A candle burns down 2 centimeters every hour."
      ],
      "c": 0,
      "r": "Exponential functions change by a constant factor over equal intervals, and doubling every hour multiplies the amount by 2 each time. The strongest distractor is the savings balance, which also grows steadily, but by a constant amount ($50) and not a constant factor, so it is linear. The car and the candle also change by constant amounts per hour."
    }
  ],
  "Geometry & Measurement": [
    {
      "q": "Two rectangles each have a perimeter of 24 units. Which statement about the rectangles must be true?",
      "a": [
        "The rectangles may have different areas.",
        "The rectangles must have the same area.",
        "The rectangles must be congruent figures.",
        "The longer rectangle has the greater area."
      ],
      "c": 0,
      "r": "Perimeter does not determine area: a 6 × 6 rectangle and a 10 × 2 rectangle both have a perimeter of 24 units, but their areas are 36 and 20 square units. The strongest distractor claims equal perimeters force equal areas, a documented misconception. The rectangles need not be congruent, and for a fixed perimeter the longer, thinner rectangle has the smaller area."
    },
    {
      "q": "How many cubes with an edge length of 1/2 inch are needed to completely fill a box that is 3 inches long, 2 inches wide, and 1 inch high?",
      "a": [
        "6",
        "12",
        "24",
        "48"
      ],
      "c": 3,
      "r": "Count cubes along each edge: 6 fit along the length, 4 along the width, and 2 along the height, for 6 × 4 × 2 = 48 cubes. Equivalently, each cube has a volume of 1/8 cubic inch and 6 ÷ 1/8 = 48. The strongest distractor, 12, doubles the volume once instead of doubling in all three dimensions. The answer 6 is the volume in cubic inches, and 24 doubles in only two dimensions."
    },
    {
      "q": "The length of each edge of a cube is doubled. By what factor is the volume of the cube multiplied?",
      "a": [
        "2",
        "4",
        "8",
        "6"
      ],
      "c": 2,
      "r": "Volume depends on three dimensions, so doubling each edge multiplies the volume by 2 × 2 × 2 = 8; a cube with edge 1 has volume 1, and a cube with edge 2 has volume 8. The strongest distractor, 4, is the factor for area, such as the area of one face. The answer 2 treats volume as a linear measure, and 6 adds the doubling across three dimensions instead of multiplying."
    },
    {
      "q": "Which statement about quadrilaterals is true?",
      "a": [
        "Every rectangle is a square.",
        "Every square is a rhombus.",
        "Every parallelogram is a rectangle.",
        "Every trapezoid is a parallelogram."
      ],
      "c": 1,
      "r": "A rhombus is a parallelogram with four congruent sides, and every square meets that definition, so every square is a rhombus (one that also has four right angles). The strongest distractor reverses a true relationship: every square is a rectangle, but a rectangle need not have four congruent sides. A parallelogram need not have right angles, and a trapezoid need not have two pairs of parallel sides."
    },
    {
      "q": "Two angles are supplementary. The measure of the larger angle is 4 times the measure of the smaller angle. What is the measure of the larger angle?",
      "a": [
        "36°",
        "72°",
        "45°",
        "144°"
      ],
      "c": 3,
      "r": "Supplementary angles sum to 180°: x + 4x = 180, so x = 36° and the larger angle is 4 × 36 = 144°. The strongest distractor, 36°, is the smaller angle, the value of x rather than the quantity asked for. 72° results from using 90° (complementary angles), and 45° divides 180 by 4."
    },
    {
      "q": "The point (-3, 5) is reflected across the x-axis. What are the coordinates of its image?",
      "a": [
        "(-3, -5)",
        "(3, 5)",
        "(3, -5)",
        "(5, -3)"
      ],
      "c": 0,
      "r": "A reflection across the x-axis keeps the x-coordinate and changes the sign of the y-coordinate, so (-3, 5) maps to (-3, -5). The strongest distractor, (3, 5), is the reflection across the y-axis. (3, -5) changes both signs, which is a 180° rotation about the origin, and (5, -3) swaps the coordinates."
    },
    {
      "q": "A triangle on the coordinate plane has vertices at (1, 1), (7, 1), and (7, 9). What is the area of the triangle?",
      "a": [
        "48 square units",
        "24 square units",
        "14 square units",
        "10 square units"
      ],
      "c": 1,
      "r": "The sides along y = 1 and x = 7 are perpendicular, with lengths 7 - 1 = 6 and 9 - 1 = 8, so the area is (1/2)(6)(8) = 24 square units. The strongest distractor, 48, multiplies the legs without taking half. The answer 14 adds the two legs, and 10 is the length of the hypotenuse."
    },
    {
      "q": "A hiker walks 2.4 kilometers, then 350 meters, then 80 centimeters. What is the total distance in meters?",
      "a": [
        "2,830 meters",
        "2,758 meters",
        "2,750.8 meters",
        "432.4 meters"
      ],
      "c": 2,
      "r": "Convert each length to meters: 2.4 km = 2,400 m and 80 cm = 0.8 m, so the total is 2,400 + 350 + 0.8 = 2,750.8 meters. The strongest distractor, 2,758, converts 80 centimeters to 8 meters, dividing by 10 instead of 100. The answer 2,830 adds the 80 without converting, and 432.4 adds all three numbers with no conversions."
    },
    {
      "q": "A carpet covers 3 square yards of floor. How many square feet does the carpet cover?",
      "a": [
        "6 square feet",
        "9 square feet",
        "81 square feet",
        "27 square feet"
      ],
      "c": 3,
      "r": "One square yard is a square 3 feet on each side, so it contains 3 × 3 = 9 square feet, and 3 square yards contain 3 × 9 = 27 square feet. The strongest distractor, 9, applies the linear factor (3 feet per yard) to an area. The answer 81 uses the cubic factor of 27, and 6 adds instead of multiplying."
    },
    {
      "q": "A ladder 17 feet long leans against a wall. The base of the ladder is 8 feet from the wall. How high up the wall does the ladder reach?",
      "a": [
        "9 feet",
        "25 feet",
        "15 feet",
        "18.8 feet"
      ],
      "c": 2,
      "r": "The ladder is the hypotenuse of a right triangle: 8² + h² = 17², so h² = 289 - 64 = 225 and h = 15 feet. The strongest distractor, 18.8 feet, adds the squares (√353) as if the ladder were a leg instead of the hypotenuse. The answer 9 subtracts the lengths without squaring, and 25 adds them."
    },
    {
      "q": "What is the distance between the points (1, 2) and (6, 14) on the coordinate plane?",
      "a": [
        "7 units",
        "13 units",
        "17 units",
        "169 units"
      ],
      "c": 1,
      "r": "The horizontal change is 6 - 1 = 5 and the vertical change is 14 - 2 = 12. By the Pythagorean theorem the distance is √(5² + 12²) = √169 = 13 units. The strongest distractor, 17, adds the two changes, which is the length of a path along the grid lines and not the straight-line distance. The answer 169 omits the square root, and 7 subtracts the changes."
    },
    {
      "q": "A photograph that is 4 inches wide and 6 inches long is enlarged so that its width is 10 inches and its shape is unchanged. What is the length of the enlargement?",
      "a": [
        "12 inches",
        "16 inches",
        "24 inches",
        "15 inches"
      ],
      "c": 3,
      "r": "Similar figures share a scale factor: 10 ÷ 4 = 2.5, and 6 × 2.5 = 15 inches. The strongest distractor, 12 inches, adds 6 to the length because 6 was added to the width; adding the same amount to both dimensions changes the shape. The answer 16 adds the two given dimensions of the enlargement problem, and 24 multiplies the original dimensions."
    },
    {
      "q": "Triangle ABC is translated 3 units to the right and then dilated by a scale factor of 2. How is the final image related to triangle ABC?",
      "a": [
        "It is congruent to triangle ABC.",
        "It is similar to triangle ABC but not congruent.",
        "It has the same area as triangle ABC.",
        "It is neither similar nor congruent to triangle ABC."
      ],
      "c": 1,
      "r": "A translation preserves size and shape, but a dilation by a factor of 2 doubles every side length while keeping the angles, so the image is similar to the original and not congruent. The strongest distractor, congruent, would be true for translations, reflections, and rotations alone. The area is multiplied by 4, not preserved, and a dilation always yields a similar figure."
    },
    {
      "q": "How many lines of symmetry does a regular hexagon have?",
      "a": [
        "2",
        "3",
        "6",
        "12"
      ],
      "c": 2,
      "r": "A regular hexagon has 6 lines of symmetry: 3 through pairs of opposite vertices and 3 through the midpoints of opposite sides. The strongest distractor, 3, counts only one of those two sets. The answer 12 counts each line twice, once from each end, and 2 counts only a vertical and a horizontal line."
    }
  ],
  "Data, Statistics & Probability": [
    {
      "q": "What is the mean absolute deviation of the data set 2, 4, 6, 8, 10?",
      "a": [
        "2.4",
        "0",
        "6",
        "8"
      ],
      "c": 0,
      "r": "The mean is 6. The distances of the values from the mean are 4, 2, 0, 2, and 4, and their average is 12 ÷ 5 = 2.4. The strongest distractor, 0, results from averaging the signed deviations (-4, -2, 0, 2, 4), which always cancel; the measure uses absolute values for that reason. The answer 6 is the mean, and 8 is the range."
    },
    {
      "q": "A principal wants to estimate the percent of the school's 600 students who favor a later start time. Which sample would support the most valid inference?",
      "a": [
        "The 60 members of the student council",
        "60 students chosen at random from the enrollment list",
        "All of the students in one sixth-grade homeroom",
        "The first 60 students to arrive at school one morning"
      ],
      "c": 1,
      "r": "A random sample from the full enrollment list gives every student the same chance of being chosen, so the sample is likely to represent the whole school. The strongest distractor, the first 60 students to arrive, is a convenience sample and is biased toward early arrivers, who may feel differently about start times. The student council and a single homeroom are not representative groups either."
    },
    {
      "q": "A bag holds 3 red marbles and 5 blue marbles. Two marbles are drawn at random, one after the other, without replacement. What is the probability that both marbles are red?",
      "a": [
        "9/64",
        "3/32",
        "3/28",
        "3/8"
      ],
      "c": 2,
      "r": "The draws are dependent. The first marble is red with probability 3/8; then 2 of the 7 remaining marbles are red, so the probability is 3/8 × 2/7 = 6/56 = 3/28. The strongest distractor, 9/64, uses 3/8 × 3/8, which would be correct only if the first marble were put back. 3/32 reduces the red marbles but not the total, and 3/8 is the probability for a single draw."
    },
    {
      "q": "A scatter plot shows that as students' weekly practice time increases, the number of errors in their recital performances tends to decrease, with the points lying close to a straight line. Which description fits the association?",
      "a": [
        "A strong positive linear association",
        "A weak positive linear association",
        "No association between the variables",
        "A strong negative linear association"
      ],
      "c": 3,
      "r": "One variable decreases as the other increases, which is a negative association, and points clustered tightly around a line make it strong and linear. The strongest distractor, strong positive, reads improvement as 'positive'; the direction of an association describes how the variables move together, not whether the outcome is desirable. A clear trend rules out both no association and a weak one."
    }
  ],
  "Teaching Mathematics": [
    {
      "q": "A sixth-grade teacher wants students to model -3 + 5 so that they can see why the sum is positive 2. Which manipulative best fits this goal?",
      "a": [
        "Base-ten blocks, to show regrouping of tens and ones",
        "Two-color counters, to form and remove zero pairs",
        "Pattern blocks, to compare the sizes of the pieces",
        "Geoboards, to build and measure plane figures"
      ],
      "c": 1,
      "r": "With two-color counters, three negative counters and five positive counters form three zero pairs, leaving two positives; the model makes the structure of integer addition visible. The strongest distractor is base-ten blocks, a strong tool for whole-number place value that has no way to represent a negative quantity. Pattern blocks and geoboards model fractions and geometry, not signed numbers."
    },
    {
      "q": "Third graders can accurately build equal groups with counters to solve multiplication problems and can explain what each group shows. According to the concrete-representational-abstract (CRA) sequence, what should the teacher do next?",
      "a": [
        "Have students draw arrays and equal-group pictures that mirror the counters.",
        "Have students write and solve multiplication equations using symbols only.",
        "Have students complete timed drills to build recall of multiplication facts.",
        "Have students keep using the counters until every fact is memorized."
      ],
      "c": 0,
      "r": "Accuracy plus explanation at the concrete stage is the cue to move to the representational stage, where drawings mirror the objects students have been handling. The strongest distractor jumps straight to symbols, skipping the stage that links the objects to the notation. Timed drills belong after efficient strategies are in place, and holding students at the concrete stage delays progress they are ready for."
    },
    {
      "q": "A fourth grader says that 0.35 is greater than 0.5 'because 35 is bigger than 5.' Which instructional response best addresses the student's misconception?",
      "a": [
        "Tell the student to add zeros until both decimals have the same number of digits.",
        "Assign additional practice problems on comparing and ordering decimals.",
        "Review the steps for rounding decimals to the nearest tenth with the student.",
        "Have the student shade 0.35 and 0.5 on hundredths grids and compare them."
      ],
      "c": 3,
      "r": "The student is applying whole-number reasoning to decimals. Shading both numbers on hundredths grids makes the contradiction visible: 0.5 covers 50 squares and 0.35 covers 35, so the student sees why 5 tenths is more. The strongest distractor, annexing zeros, produces correct answers but is a rule without meaning and leaves the misconception in place. More practice or a rounding review does not confront the faulty idea."
    },
    {
      "q": "A fifth grader's work shows 0.4 × 0.2 = 0.8, 0.3 × 0.3 = 0.9, and 0.5 × 0.1 = 0.5. Which statement best describes the student's error?",
      "a": [
        "The student adds the two decimals instead of multiplying them together.",
        "The student rounds each product to the nearest tenth before recording it.",
        "The student places the decimal point as in addition, keeping tenths as tenths.",
        "The student ignores the decimal points and records a whole-number product."
      ],
      "c": 2,
      "r": "The student multiplies the digits correctly (4 × 2 = 8) but keeps one decimal place, as if lining up decimal points the way addition requires. Tenths times tenths are hundredths, so 0.4 × 0.2 = 0.08. The strongest distractor is that the student adds, but 0.4 + 0.2 = 0.6, which does not match the work. Rounding does not explain the samples, and ignoring the decimal points would give 8, 9, and 5."
    },
    {
      "q": "Students read: 'Maya has 12 stickers. She has 5 fewer stickers than Jon. How many stickers does Jon have?' Many students answer 7. Which instructional approach best addresses the source of this error?",
      "a": [
        "Have students draw a tape diagram showing which quantity is larger.",
        "Have students post a chart of keywords for each of the operations.",
        "Have students practice subtraction facts to build greater fluency.",
        "Have students circle the numbers and underline the question asked."
      ],
      "c": 0,
      "r": "Students saw 'fewer' and subtracted. In this comparison problem Jon has the larger amount, so the answer is 12 + 5 = 17. A tape diagram requires students to represent the relationship between the two quantities before choosing an operation. The strongest distractor, a keyword chart, reinforces the very habit that caused the error. Fact practice and marking up the text do not address the structure of the problem."
    },
    {
      "q": "A teacher is introducing the area formula for a parallelogram. Which activity best develops students' conceptual understanding of the formula?",
      "a": [
        "Students memorize A = bh and apply it to twenty practice problems.",
        "Students copy the formula into notebooks along with a worked example.",
        "Students cut a triangle from a paper parallelogram and form a rectangle.",
        "Students use calculators to check the areas of several parallelograms."
      ],
      "c": 2,
      "r": "Cutting a right triangle from one end of a parallelogram and sliding it to the other end forms a rectangle with the same base and height, so students see why the area is base times height. The strongest distractor, memorizing and practicing the formula, can build fluency but supplies no reason the formula works. Copying an example and checking answers with a calculator are also procedural."
    },
    {
      "q": "During a class discussion, a student offers an incorrect solution to a problem. Which teacher move best promotes mathematical reasoning for the whole class?",
      "a": [
        "State the correct answer right away so that the error does not spread to others.",
        "Ask the student to explain the thinking and invite classmates to respond to it.",
        "Call on other students until one of them gives the correct solution to the problem.",
        "Praise the student's effort and then move the discussion on to the next problem."
      ],
      "c": 1,
      "r": "Asking for an explanation and inviting agreement or disagreement with reasons makes student thinking public and gives the class an argument to analyze, the heart of constructing and critiquing reasoning. The strongest distractor, correcting immediately, is efficient but leaves the teacher doing the reasoning. Hunting for a right answer or moving on treats the error as something to get past, not as material for learning."
    },
    {
      "q": "A first grader solves 8 + 3 by saying 'eight' and then counting 'nine, ten, eleven' on three fingers. Which strategy should instruction target next?",
      "a": [
        "Counting out eight counters and three counters and counting them all",
        "Lining up the addends vertically and applying the standard algorithm",
        "Recalling the fact from memory through daily timed flash-card drills",
        "Making a ten by breaking the 3 into 2 and 1 to think 8 + 2 + 1"
      ],
      "c": 3,
      "r": "The student is counting on from the larger addend. The next step in the documented progression is a derived-fact strategy such as making a ten: 8 + 2 = 10, and 1 more is 11. The strongest distractor, timed fact drills, pushes for recall before the student has an efficient reasoning strategy to draw on. Counting all is an earlier strategy, and the standard algorithm does not apply to a single-digit fact."
    },
    {
      "q": "A teacher wants to find out whether students understand why 2/3 and 4/6 are equivalent. Which assessment task would give the most useful evidence?",
      "a": [
        "A worksheet of twenty items that ask students to multiply to find equivalents",
        "A timed quiz on which students circle the pairs of equivalent fractions",
        "A prompt to show on a number line or drawing why 2/3 and 4/6 are equal",
        "A set of true-or-false statements about pairs of equivalent fractions"
      ],
      "c": 2,
      "r": "A drawing or number line with an explanation shows whether students see that the same amount has been partitioned into twice as many, smaller pieces. The strongest distractor, the multiplication worksheet, can be completed correctly by a student who has memorized 'multiply top and bottom by the same number' with no idea why it works. Timed and true-or-false formats reveal answers, not reasoning."
    },
    {
      "q": "A multilingual learner computes accurately but has difficulty with word problems written in English. Which support is most appropriate?",
      "a": [
        "Act out problems and use visuals while teaching the math vocabulary.",
        "Assign computation problems only until the student's English improves.",
        "Give the student a translated list of keywords for each operation.",
        "Pair the student with a classmate who can supply the final answers."
      ],
      "c": 0,
      "r": "Acting out situations, using visual representations, and teaching mathematical vocabulary explicitly give the student access to the language of the problem while keeping the mathematical thinking intact. The strongest distractor, assigning computation only, removes the language barrier by removing the student's opportunity to learn problem solving. Keyword lists mislead in any language, and receiving answers from a peer builds neither language nor mathematics."
    },
    {
      "q": "Second graders are asked to complete 8 + 4 = __ + 5. Most students write 12 in the blank. Which misconception does this response reveal?",
      "a": [
        "Students do not yet know the basic addition facts with sums through 12.",
        "Students believe that addition can be performed in only one direction.",
        "Students confuse the commutative property with the associative property.",
        "Students read the equal sign as a signal to write the answer that comes next."
      ],
      "c": 3,
      "r": "Writing 12 shows an operational view of the equal sign: 'the answer goes here.' The equal sign states that the two sides have the same value, so the blank must be 7. The strongest distractor is weak fact knowledge, but the students computed 8 + 4 = 12 correctly; the facts are not the problem. The response involves no confusion about direction or about properties of operations."
    },
    {
      "q": "A third-grade teacher wants students to understand fractions as numbers that have a size and can be ordered, not only as parts of a shape. Which representation best supports this goal?",
      "a": [
        "Circles divided into equal parts with some of the parts shaded",
        "A number line marked from 0 to 2 and partitioned into equal lengths",
        "Sets of two-color counters showing a fraction of the group",
        "A multiplication chart used for finding equivalent fractions"
      ],
      "c": 1,
      "r": "A number line places fractions among the whole numbers, so students see each fraction as a point with a magnitude that can be compared, ordered, and extended beyond 1. The strongest distractor, shaded circles, is the familiar part-whole model, which supports naming fractions but encourages thinking of a fraction as two counts and not as one number. Set models and multiplication charts do not show magnitude either."
    }
  ]
};
