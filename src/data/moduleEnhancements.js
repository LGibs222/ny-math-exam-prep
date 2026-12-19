// Math (222) module enhancements (applied examples, key terms, Quick Checks,
// Categorize games). Keyed by MODULES domain; arrays positional to each module's concepts.
export const MODULE_ENHANCEMENTS = {
  "Number Sense & Operations": [
    {
      "keyTerms": [
        {
          "term": "Base-Ten Place Value",
          "def": "Each position in a numeral is worth 10 times the position to its right and one-tenth of the position to its left."
        },
        {
          "term": "Expanded Form",
          "def": "Writing a number as the sum of the value of each digit by its place (e.g., 4,305 = 4,000 + 300 + 5)."
        },
        {
          "term": "Relative Value Comparison",
          "def": "Determining how many times one digit's positional value is compared with the same digit in a different position, found by dividing the actual values."
        },
        {
          "term": "Decimal Place Value",
          "def": "Places to the right of the decimal point represent tenths, hundredths, and thousandths, extending the base-ten pattern symmetrically across the decimal point."
        }
      ],
      "quickCheck": {
        "prompt": "A student says, 'The digit 4 in 4,200 is 10 times as great as the digit 4 in 420.' Is the student correct? Explain your reasoning.",
        "answer": "Yes, the student is correct. The 4 in 4,200 represents 4,000 and the 4 in 420 represents 400. Dividing the actual values (4,000 / 400 = 10) confirms the 4 in the thousands place is exactly 10 times the value of the 4 in the hundreds place, consistent with the base-ten structure.",
        "hint": "Compare the actual positional values of the digit 4 in each number rather than counting how many digit positions apart they are."
      },
      "example": "During a grade-4 place-value lesson, a teacher writes 55,500 on the board and asks students to compare the value of each 5. Students calculate that the 5 in the ten-thousands place (50,000) is 100 times the 5 in the hundreds place (500), reinforcing that each step left multiplies value by 10.",
      "categorize": {
        "title": "Place Value or Not Place Value?",
        "categories": [
          {
            "id": "pv",
            "label": "Place-Value Reasoning",
            "color": "#2563eb",
            "short": "PV"
          },
          {
            "id": "not",
            "label": "Not Place-Value Reasoning",
            "color": "#9a2929",
            "short": "No"
          }
        ],
        "items": [
          {
            "text": "The 3 in 3,400 is worth 10 times the 3 in 340",
            "correct": "pv",
            "explanation": "Comparing positional values of the same digit (3,000 vs. 300) is direct base-ten place-value reasoning."
          },
          {
            "text": "0.084 is read as eighty-four thousandths",
            "correct": "pv",
            "explanation": "Reading a decimal by its rightmost occupied place (thousandths) is a direct application of decimal place value."
          },
          {
            "text": "Writing 6,052 as 6,000 + 50 + 2",
            "correct": "pv",
            "explanation": "Expanded form decomposes each digit by its positional value, the core of place-value understanding."
          },
          {
            "text": "Counting on 3 from 7 to get 10",
            "correct": "not",
            "explanation": "Counting on is a number-facts strategy, not a comparison of positional values in a multi-digit numeral."
          },
          {
            "text": "The digit 7 in 700 is 10 times the digit 7 in 70",
            "correct": "pv",
            "explanation": "700 = 7 x 100 and 70 = 7 x 10; the ratio 100/10 = 10 reflects the base-ten relationship between adjacent places."
          },
          {
            "text": "Memorizing that 6 x 8 = 48",
            "correct": "not",
            "explanation": "Recalling a basic multiplication fact does not involve understanding the structure of positional value in a numeral."
          }
        ]
      }
    },
    {
      "keyTerms": [
        {
          "term": "Commutative Property",
          "def": "The order of addends or factors can be reversed without changing the sum or product (a + b = b + a)."
        },
        {
          "term": "Associative Property",
          "def": "Addends or factors can be regrouped without changing the result: (a + b) + c = a + (b + c)."
        },
        {
          "term": "Distributive Property",
          "def": "Multiplying a factor by a sum equals the sum of the products: a(b + c) = ab + ac."
        },
        {
          "term": "Identity Element",
          "def": "Zero is the additive identity; one is the multiplicative identity, each leaving the other number unchanged."
        }
      ],
      "quickCheck": {
        "prompt": "A grade-5 student computes 7 x 98 mentally by thinking '7 x 100 - 7 x 2 = 700 - 14 = 686.' Which property justifies this strategy, and why does it work?",
        "answer": "The distributive property justifies this strategy. The student rewrote 98 as (100 - 2) and distributed the factor 7 across both terms: 7 x (100 - 2) = (7 x 100) - (7 x 2). This is the only property that breaks a factor apart across addition or subtraction.",
        "hint": "Consider which property involves multiplying a single factor by two separate parts of another number."
      },
      "example": "A grade-3 teacher writes 4 x (5 x 3) = (4 x 5) x 3 on the board and asks students which property lets them choose which pair to multiply first. Students recognize the associative property and use it to find the easier product 20 x 3 rather than 4 x 15.",
      "categorize": {
        "title": "Which Property Justifies It?",
        "categories": [
          {
            "id": "comm",
            "label": "Commutative",
            "color": "#2563eb",
            "short": "Com"
          },
          {
            "id": "assoc",
            "label": "Associative",
            "color": "#3d6b3d",
            "short": "Asc"
          },
          {
            "id": "dist",
            "label": "Distributive",
            "color": "#8a5a1f",
            "short": "Dst"
          },
          {
            "id": "iden",
            "label": "Identity",
            "color": "#6f3047",
            "short": "Idn"
          }
        ],
        "items": [
          {
            "text": "3 + 9 = 9 + 3",
            "correct": "comm",
            "explanation": "The addends are reordered without regrouping, the defining feature of the commutative property for addition."
          },
          {
            "text": "(2 + 8) + 5 = 2 + (8 + 5)",
            "correct": "assoc",
            "explanation": "The grouping of three addends changes but the order stays the same, that is the associative property."
          },
          {
            "text": "6 x (10 + 4) = 6 x 10 + 6 x 4",
            "correct": "dist",
            "explanation": "One factor is multiplied across the sum inside parentheses, the only property that breaks a factor apart."
          },
          {
            "text": "n x 1 = n",
            "correct": "iden",
            "explanation": "Multiplying any number by 1 leaves it unchanged; 1 is the multiplicative identity element."
          },
          {
            "text": "5 x 6 = 6 x 5",
            "correct": "comm",
            "explanation": "The factors are reordered; the product is unchanged, commutative property for multiplication."
          },
          {
            "text": "n + 0 = n",
            "correct": "iden",
            "explanation": "Adding zero to any number leaves it unchanged; 0 is the additive identity element."
          },
          {
            "text": "9 x 99 computed as 9 x 100 - 9 x 1",
            "correct": "dist",
            "explanation": "99 is rewritten as (100 - 1) and 9 is distributed across both terms, a classic distributive-property mental-math move."
          }
        ]
      }
    },
    {
      "keyTerms": [
        {
          "term": "Order of Operations",
          "def": "The agreed sequence for evaluating expressions: grouping symbols, exponents, multiplication/division left to right, then addition/subtraction left to right."
        },
        {
          "term": "Left-to-Right Rule",
          "def": "When operations share the same precedence level (x/div or +/-), they are evaluated from left to right, not by type."
        },
        {
          "term": "Grouping Symbols",
          "def": "Parentheses, brackets, or braces that override standard precedence and require evaluation first."
        },
        {
          "term": "Exponent",
          "def": "Indicates repeated multiplication of a base by itself; 3 squared equals 9, not 3 x 2 = 6."
        }
      ],
      "quickCheck": {
        "prompt": "A student evaluates 48 / 6 x 2 and gets 4 by computing 6 x 2 first. What error did the student make, and what is the correct value?",
        "answer": "The student incorrectly treated multiplication as having higher precedence than division. Because division and multiplication are at the same precedence level, the expression must be evaluated left to right: 48 / 6 = 8, then 8 x 2 = 16. The correct answer is 16.",
        "hint": "Multiplication and division do not have different ranks. Consider what the left-to-right rule requires when they appear together."
      },
      "example": "A grade-6 teacher presents 36 - 3 + 10 and collects two answers: 43 and 23. She uses both solutions to show that performing the subtraction before the addition (left to right) gives 43, while incorrectly prioritizing addition gives 23, illustrating the left-to-right rule for same-level operations.",
      "categorize": {
        "title": "Correct or Incorrect Order-of-Operations Step?",
        "categories": [
          {
            "id": "correct",
            "label": "Correct Application",
            "color": "#3d6b3d",
            "short": "OK"
          },
          {
            "id": "error",
            "label": "Order-of-Operations Error",
            "color": "#9a2929",
            "short": "Err"
          }
        ],
        "items": [
          {
            "text": "In 48 / 6 x 2, computing 48 / 6 = 8 first, then 8 x 2 = 16",
            "correct": "correct",
            "explanation": "Division and multiplication are evaluated left to right; dividing first is correct."
          },
          {
            "text": "In 48 / 6 x 2, computing 6 x 2 = 12 first, then 48 / 12 = 4",
            "correct": "error",
            "explanation": "Treating multiplication as outranking division violates the left-to-right rule for same-level operations."
          },
          {
            "text": "In 36 - 3 + 10, computing 36 - 3 = 33 first, then 33 + 10 = 43",
            "correct": "correct",
            "explanation": "Subtraction and addition share a precedence level and are evaluated left to right; subtracting first is correct."
          },
          {
            "text": "In 36 - 3 + 10, computing 3 + 10 = 13 first, then 36 - 13 = 23",
            "correct": "error",
            "explanation": "Adding before subtracting reverses the required left-to-right sequence and produces the wrong answer."
          },
          {
            "text": "Evaluating 3 squared as 9 (3 x 3)",
            "correct": "correct",
            "explanation": "An exponent means repeated multiplication of the base; 3 squared = 3 x 3 = 9."
          },
          {
            "text": "Evaluating 3 squared as 6 (3 x 2)",
            "correct": "error",
            "explanation": "Misreading the exponent as a multiplication factor confuses exponential notation with multiplication."
          }
        ]
      }
    },
    {
      "keyTerms": [
        {
          "term": "Greatest Common Factor (GCF)",
          "def": "The largest whole number that divides two or more numbers evenly; found by taking the lowest power of each shared prime factor."
        },
        {
          "term": "Least Common Multiple (LCM)",
          "def": "The smallest positive multiple shared by two or more numbers; found by taking the highest power of every prime that appears."
        },
        {
          "term": "Prime Factorization",
          "def": "Expressing a composite number as a product of prime numbers only; including a composite factor such as 10 makes the expression invalid."
        },
        {
          "term": "Prime Number",
          "def": "A whole number greater than 1 with exactly two factors: 1 and itself."
        }
      ],
      "quickCheck": {
        "prompt": "Two school buses depart from the same stop, one every 12 minutes and one every 18 minutes. They just left together. In how many minutes will they next depart at the same time? Which concept (GCF or LCM) applies, and why?",
        "answer": "This problem requires the LCM because two repeating cycles must align again. The prime factorization of 12 is 2 squared x 3 and of 18 is 2 x 3 squared. Taking the highest power of each prime gives LCM = 4 x 9 = 36. The buses will next depart together in 36 minutes.",
        "hint": "Ask whether the problem is about dividing things into the largest equal groups (GCF) or about finding when two repeating events coincide again (LCM)."
      },
      "example": "A grade-6 teacher asks students to find the GCF of 36 and 48 using prime factorization. Students write 36 = 2 squared x 3 squared and 48 = 2 to the fourth x 3, then take the lowest power of each shared prime to get GCF = 12, confirming both quantities can form 12 equal groups with nothing left over.",
      "categorize": {
        "title": "GCF or LCM Problem?",
        "categories": [
          {
            "id": "gcf",
            "label": "Greatest Common Factor",
            "color": "#a14a1f",
            "short": "GCF"
          },
          {
            "id": "lcm",
            "label": "Least Common Multiple",
            "color": "#2563eb",
            "short": "LCM"
          }
        ],
        "items": [
          {
            "text": "Packing 24 apples and 36 oranges into identical bags with no fruit left over: largest possible bag size?",
            "correct": "gcf",
            "explanation": "You need the largest equal groups that divide both quantities evenly, the GCF of 24 and 36."
          },
          {
            "text": "Two events repeat every 8 days and every 12 days: when will they next fall on the same day?",
            "correct": "lcm",
            "explanation": "Finding when two cycles align again requires the LCM of 8 and 12."
          },
          {
            "text": "Cutting rope lengths of 30 ft and 42 ft into equal pieces of the longest possible length?",
            "correct": "gcf",
            "explanation": "The longest equal piece that divides both lengths without remainder is the GCF of 30 and 42."
          },
          {
            "text": "A red light blinks every 4 seconds, a blue light every 6 seconds: when do they next blink together?",
            "correct": "lcm",
            "explanation": "Two repeating intervals coinciding again is an LCM situation."
          },
          {
            "text": "Arranging 18 boys and 24 girls into the largest equal mixed groups with no one left out?",
            "correct": "gcf",
            "explanation": "The largest group size that divides both 18 and 24 evenly is their GCF."
          },
          {
            "text": "Finding the smallest number of tiles that fills both a 9-tile row and a 15-tile row exactly?",
            "correct": "lcm",
            "explanation": "The smallest count that is a multiple of both 9 and 15 is the LCM."
          }
        ]
      }
    },
    {
      "keyTerms": [
        {
          "term": "Compatible Numbers",
          "def": "Numbers chosen because they are easy to compute mentally and close to the actual values (e.g., 25 x 16 becomes 25 x 4 x 4)."
        },
        {
          "term": "Front-End Estimation",
          "def": "Using the leading (front) digits of numbers to form a quick estimate, then adjusting for the remaining digits."
        },
        {
          "term": "Compensation (Addition)",
          "def": "Adding an amount to one addend while subtracting the same amount from the other, keeping the sum unchanged."
        },
        {
          "term": "Compensation (Subtraction)",
          "def": "Adding the same amount to both the minuend and subtrahend to preserve the difference and simplify the computation."
        }
      ],
      "quickCheck": {
        "prompt": "A student estimates 497 + 236 by changing the problem to 500 + 233. Is this a valid strategy? Identify the strategy used and explain why the sum is preserved.",
        "answer": "Yes, this is a valid compensation strategy for addition. The student added 3 to 497 to make 500, then subtracted 3 from 236 to make 233. Because equal amounts were added to one addend and subtracted from the other, the total sum is preserved, and the result of 733 is exact.",
        "hint": "Think about what happens to the total when you add a value to one number and remove the same value from the other number in an addition problem."
      },
      "example": "A grade-4 teacher demonstrates compatible numbers by rewriting 25 x 16 as 25 x 4 x 4, since 25 x 4 = 100 and 100 x 4 = 400. Students see that decomposing 16 into factors that pair neatly with 25 makes the computation mental-math friendly while keeping the product exact.",
      "categorize": {
        "title": "Which Mental-Math Strategy Is It?",
        "categories": [
          {
            "id": "compat",
            "label": "Compatible Numbers",
            "color": "#2563eb",
            "short": "Cmp"
          },
          {
            "id": "frontend",
            "label": "Front-End Estimation",
            "color": "#8a5a1f",
            "short": "FE"
          },
          {
            "id": "compadd",
            "label": "Compensation (Addition)",
            "color": "#3d6b3d",
            "short": "C+"
          },
          {
            "id": "compsub",
            "label": "Compensation (Subtraction)",
            "color": "#6f3047",
            "short": "C-"
          }
        ],
        "items": [
          {
            "text": "Change 596 + 248 to 600 + 244 (add 4 to one addend, subtract 4 from the other) to get 844",
            "correct": "compadd",
            "explanation": "Adding to one addend and subtracting the same amount from the other preserves the sum, the addition compensation strategy."
          },
          {
            "text": "Change 72 - 38 to 74 - 40 (add 2 to both numbers) to get 34",
            "correct": "compsub",
            "explanation": "Adding the same amount to both the minuend and subtrahend preserves the difference, the subtraction compensation strategy."
          },
          {
            "text": "Rewrite 50 x 18 as 50 x 2 x 9 because 50 x 2 = 100, giving 900",
            "correct": "compat",
            "explanation": "Decomposing a factor into parts that pair into easy products (100 x 9) is the compatible-numbers strategy and stays exact."
          },
          {
            "text": "Estimate 482 + 311 as 400 + 300 = 700 using only the leading digits",
            "correct": "frontend",
            "explanation": "Using the front (leading) digits to form a quick rough estimate is front-end estimation."
          },
          {
            "text": "Change 83 - 47 to 86 - 50 (add 3 to both numbers) to get 36",
            "correct": "compsub",
            "explanation": "Adding the same amount to both numbers in a subtraction keeps the difference unchanged, subtraction compensation."
          },
          {
            "text": "Rewrite 25 x 16 as 25 x 4 x 4 because 25 x 4 = 100, giving 400",
            "correct": "compat",
            "explanation": "Breaking 16 into factors that pair neatly with 25 into an easy product is the compatible-numbers strategy."
          }
        ]
      }
    },
    {
      "keyTerms": [
        {
          "term": "Regrouping (Carrying)",
          "def": "In addition or multiplication, recording a value in the next higher place when a column sum reaches 10 or more; encodes place value."
        },
        {
          "term": "Partial Products",
          "def": "Intermediate products formed by multiplying each place-value component separately; they make the distributive property visible in multi-digit multiplication."
        },
        {
          "term": "Partial Quotients",
          "def": "A long-division strategy that repeatedly subtracts easy multiples of the divisor, accumulating the quotient in stages."
        },
        {
          "term": "Buggy Algorithm",
          "def": "A flawed but systematic student procedure that produces consistent errors; diagnosing it requires understanding the underlying place-value logic."
        }
      ],
      "quickCheck": {
        "prompt": "A student consistently solves subtraction problems by always subtracting the smaller digit from the larger digit in each column, regardless of position (e.g., 52 - 38 = 26 instead of 14). What is the name of this error pattern, and what place-value understanding does the student lack?",
        "answer": "This is a 'smaller-from-larger' buggy algorithm. The student lacks the understanding that in subtraction the top digit in a column may be less than the bottom digit, requiring regrouping from the next higher place. Without regrouping, the student treats each column as independent rather than as part of the connected base-ten positional system.",
        "hint": "Think about what it means when the digit on top in a column is smaller than the digit on the bottom. What action does the standard algorithm require, and which place-value concept does it rely on?"
      },
      "example": "A grade-5 teacher asks students to show why 23 x 14 = 322 using partial products: 20 x 10, 20 x 4, 3 x 10, and 3 x 4. Students see all four products (200 + 80 + 30 + 12) before combining them, making the distributive property and the logic behind the standard algorithm explicit and visible.",
      "categorize": {
        "title": "Algorithm Step: Place-Value Logic or Procedural Shortcut?",
        "categories": [
          {
            "id": "pv",
            "label": "Place-Value Logic",
            "color": "#3d6b3d",
            "short": "PV"
          },
          {
            "id": "short",
            "label": "Procedural Shortcut (Rote)",
            "color": "#9a2929",
            "short": "Rote"
          }
        ],
        "items": [
          {
            "text": "'Carry the 1' in addition because the column sum is 13: the 1 represents one ten regrouped to the tens place",
            "correct": "pv",
            "explanation": "Regrouping encodes base-ten structure: a sum of 13 ones equals 1 ten + 3 ones; the carried '1' is one group of ten."
          },
          {
            "text": "Memorizing 'multiply bottom row, shift one space left, then add' without knowing why the shift happens",
            "correct": "short",
            "explanation": "The shift represents multiplying by a tens-place digit (x10), but performing it without that understanding is rote procedure."
          },
          {
            "text": "Partial products in 23 x 14 identified as 200 + 80 + 30 + 12 via the distributive property",
            "correct": "pv",
            "explanation": "Decomposing each factor by place value and multiplying every pair makes the distributive property, the foundation of the algorithm, explicit."
          },
          {
            "text": "Always subtracting the smaller digit from the larger digit in each column regardless of position",
            "correct": "short",
            "explanation": "This buggy shortcut ignores regrouping and treats columns as independent rather than connected by base-ten place value."
          },
          {
            "text": "Using partial quotients in division to subtract easy multiples of the divisor and accumulate the quotient",
            "correct": "pv",
            "explanation": "Partial quotients make the place-value logic of long division visible by showing repeated subtraction of place-value-sized chunks."
          }
        ]
      }
    }
  ],
  "Ratios & Proportional Relationships": [
    {
      "keyTerms": [
        {
          "term": "Ratio",
          "def": "A multiplicative comparison of two quantities, written a:b and read 'a to b.'"
        },
        {
          "term": "Equivalent Ratios",
          "def": "Ratios naming the same relationship, formed by multiplying or dividing both parts by the same nonzero factor."
        },
        {
          "term": "Tape Diagram",
          "def": "A bar model that partitions a quantity into equal-sized units to show a ratio relationship visually."
        },
        {
          "term": "Part-to-Part Ratio",
          "def": "A ratio comparing one part of a whole to another part; the whole equals the sum of all parts."
        }
      ],
      "quickCheck": {
        "prompt": "A school library has fiction and nonfiction books in a ratio of 5:3. If there are 120 nonfiction books, how many books are in the library in total?",
        "answer": "The nonfiction part is 3 units equal to 120 books, so one unit equals 120 ÷ 3 = 40 books. The total is 5 + 3 = 8 units, so 8 × 40 = 320 books. The critical step is multiplying the unit value by the SUM of the parts (8) to find the whole, not just scaling the nonfiction count.",
        "hint": "Find the value of one unit first, then multiply by the total number of parts (the sum of both numbers), not just the fiction parts."
      },
      "example": "A teacher draws a tape diagram showing 5 blue segments and 3 red segments for a juice-to-water ratio in a punch recipe. When one part equals 2 cups, students reason that the whole is 8 parts, so 8 × 2 = 16 cups total, rather than scaling only one ingredient.",
      "categorize": {
        "title": "Which step belongs to which stage of solving a part-to-part ratio problem?",
        "categories": [
          {
            "id": "find_part",
            "label": "Find One Part",
            "color": "#3d6b3d",
            "short": "1pt"
          },
          {
            "id": "find_total",
            "label": "Find the Total",
            "color": "#2563eb",
            "short": "Tot"
          }
        ],
        "items": [
          {
            "text": "Identify which given quantity matches which number in the a:b ratio",
            "correct": "find_part",
            "explanation": "Assigning the known quantity to its ratio position must happen before you can find the value of one unit."
          },
          {
            "text": "Divide the known quantity by its ratio number to get the value of one unit",
            "correct": "find_part",
            "explanation": "Finding the value of a single unit is the step that precedes any scaling."
          },
          {
            "text": "Use the scale factor to confirm the value of one unit",
            "correct": "find_part",
            "explanation": "Establishing the scale factor pins down the unit value, still part of the 'find one part' stage."
          },
          {
            "text": "Add all ratio parts together (for example, 5 + 3 = 8)",
            "correct": "find_total",
            "explanation": "The whole corresponds to the SUM of all parts, a step candidates often skip."
          },
          {
            "text": "Multiply one unit's value by the sum of all parts",
            "correct": "find_total",
            "explanation": "Once one unit is known, multiplying by the total number of parts gives the whole."
          },
          {
            "text": "Check that the answer equals the fiction count plus the nonfiction count",
            "correct": "find_total",
            "explanation": "Verifying that the parts sum to the computed whole is a check on the total."
          }
        ]
      }
    },
    {
      "keyTerms": [
        {
          "term": "Unit Rate",
          "def": "The amount per one unit of the second quantity, found by dividing the first quantity by the second."
        },
        {
          "term": "Complex Fraction",
          "def": "A fraction whose numerator or denominator is itself a fraction; it arises when finding a unit rate from fractional quantities."
        },
        {
          "term": "Divisor",
          "def": "In a ÷ b, the divisor b is the quantity you divide by; for a unit rate it is the second quantity."
        },
        {
          "term": "Rate Comparison",
          "def": "Deciding which of two rates is greater by computing and comparing their unit rates."
        }
      ],
      "quickCheck": {
        "prompt": "One student runs 2½ miles in ¾ of an hour. A second student runs 3 miles in ⅘ of an hour. Which student runs at the faster unit rate, and what is each rate in miles per hour?",
        "answer": "Student 1: 5/2 ÷ 3/4 = 5/2 × 4/3 = 20/6 = 10/3 ≈ 3.33 mph. Student 2: 3 ÷ 4/5 = 3 × 5/4 = 15/4 = 3.75 mph. Student 2 is faster. The key is dividing distance by time (not multiplying) and multiplying by the reciprocal of the time fraction.",
        "hint": "Convert each mixed number to an improper fraction, then divide distance by time by multiplying by the reciprocal of the time fraction."
      },
      "example": "A class compares two trail-mix offers: Brand A is $3.50 for ¾ lb and Brand B is $4.20 for ⅞ lb. Students set up a complex fraction for each and divide to get the cost per pound (about $4.67 vs $4.80), seeing that dividing by a quantity less than one pound makes the per-pound price larger than the sticker price, so Brand A is the better buy.",
      "categorize": {
        "title": "Correct unit-rate procedure or common error?",
        "categories": [
          {
            "id": "correct",
            "label": "Correct Procedure",
            "color": "#3d6b3d",
            "short": "OK"
          },
          {
            "id": "error",
            "label": "Common Error",
            "color": "#9a2929",
            "short": "Err"
          }
        ],
        "items": [
          {
            "text": "Divide distance by time to find miles per hour",
            "correct": "correct",
            "explanation": "A unit rate always divides the first quantity by the second."
          },
          {
            "text": "Multiply 2½ × ¾ to find the unit rate",
            "correct": "error",
            "explanation": "Multiplying the two quantities is the dominant error; the operation must be division."
          },
          {
            "text": "Rewrite 5/2 ÷ 3/4 as 5/2 × 4/3, then simplify",
            "correct": "correct",
            "explanation": "Multiplying by the reciprocal of the divisor correctly resolves the complex fraction."
          },
          {
            "text": "Compare two prices by looking only at the larger total cost",
            "correct": "error",
            "explanation": "Ignoring the quantity makes the comparison meaningless; unit rates are required."
          },
          {
            "text": "Convert mixed numbers to improper fractions before dividing",
            "correct": "correct",
            "explanation": "Mixed numbers must be converted first for the division algorithm to work cleanly."
          },
          {
            "text": "Add 2½ + ¾ to find the rate",
            "correct": "error",
            "explanation": "Addition combines quantities, not rates; a unit rate always requires division."
          }
        ]
      }
    },
    {
      "keyTerms": [
        {
          "term": "Constant of Proportionality (k)",
          "def": "The fixed value y/x in a proportional relationship; it equals the slope of the line through the origin."
        },
        {
          "term": "Proportional Relationship",
          "def": "A relationship where y = kx; the ratio y/x is the same constant for every (x, y) pair."
        },
        {
          "term": "Non-Proportional Linear Relationship",
          "def": "A relationship y = kx + b with b ≠ 0; it is linear but its graph does not pass through the origin."
        },
        {
          "term": "Origin",
          "def": "The point (0, 0); a proportional relationship's graph always passes through it."
        }
      ],
      "quickCheck": {
        "prompt": "A table shows (x, y) pairs (2, 7), (4, 13), (6, 19). A student claims the relationship is proportional because consecutive y-values increase by a constant 6. Is the student correct? Explain.",
        "answer": "The student is incorrect. Proportionality requires y/x to be constant: 7/2 = 3.5, 13/4 = 3.25, 19/6 ≈ 3.17, which differ. The data fit y = 3x + 1, with b = 1 ≠ 0, so the relationship is linear but not proportional. Constant differences signal a linear pattern, not proportionality.",
        "hint": "Test whether y/x is the same for every row. Constant differences alone do not prove proportionality; a nonzero constant added to kx breaks it."
      },
      "example": "A teacher shows two fare tables: a taxi charging $2.50 per mile (y = 2.5x) and one charging a $3 base fee plus $2 per mile (y = 2x + 3). Students graph both, see which line passes through the origin, and test every row's y/x ratio to classify each relationship.",
      "categorize": {
        "title": "Proportional or not proportional?",
        "categories": [
          {
            "id": "prop",
            "label": "Proportional",
            "color": "#2563eb",
            "short": "Prop"
          },
          {
            "id": "nonprop",
            "label": "Not Proportional",
            "color": "#6f3047",
            "short": "Not"
          }
        ],
        "items": [
          {
            "text": "y = 4x; the graph passes through (0, 0)",
            "correct": "prop",
            "explanation": "y = kx with no added constant and a graph through the origin is the defining form."
          },
          {
            "text": "y = 4x + 2; table shows (1, 6), (2, 10), (3, 14)",
            "correct": "nonprop",
            "explanation": "The +2 means y/x varies and the graph crosses the y-axis at 2, not the origin."
          },
          {
            "text": "Table: (3, 9), (6, 18), (9, 27), where each y/x = 3",
            "correct": "prop",
            "explanation": "A constant y/x = k = 3 across every row confirms proportionality."
          },
          {
            "text": "Table: (1, 5), (2, 7), (3, 9), where each y increases by 2",
            "correct": "nonprop",
            "explanation": "These fit y = 2x + 3; y/x is not constant, so the relationship is not proportional."
          },
          {
            "text": "A straight line through the origin with slope ½",
            "correct": "prop",
            "explanation": "Passing through the origin with a constant slope is the graphical test for proportionality."
          },
          {
            "text": "A straight line that crosses the y-axis at (0, 5)",
            "correct": "nonprop",
            "explanation": "A nonzero y-intercept means b ≠ 0; the relationship is linear but not proportional."
          }
        ]
      }
    },
    {
      "keyTerms": [
        {
          "term": "Slope",
          "def": "The rate of change of a line: change in y divided by change in x between any two points on the line; it is undefined for a vertical line."
        },
        {
          "term": "y-intercept",
          "def": "The value of y where a line crosses the y-axis, which is the value of the function when x = 0."
        },
        {
          "term": "Slope-intercept form",
          "def": "The equation y = mx + b, in which m is the slope and b is the y-intercept."
        },
        {
          "term": "Slope triangle",
          "def": "A right triangle drawn between two points on a line; all slope triangles on one line are similar, so rise ÷ run is constant."
        }
      ],
      "quickCheck": {
        "prompt": "A line passes through (1, 4) and (3, 10). A student computes the slope as (3 - 1) ÷ (10 - 4) = 1/3. Is this correct? Explain the error if there is one.",
        "answer": "It is not correct. The student divided the change in x by the change in y. Slope is the change in y over the change in x: (10 - 4) ÷ (3 - 1) = 6 ÷ 2 = 3.",
        "hint": "Which change goes in the numerator: the vertical one or the horizontal one?"
      },
      "example": "An eighth-grade class graphs the cost of apples at $2 per pound. Students draw a small right triangle between (1, 2) and (2, 4) and a larger one between (1, 2) and (5, 10), then find that rise ÷ run is 2 in both, connecting the unit rate to the slope of the line.",
      "categorize": {
        "title": "Proportional or Not Proportional?",
        "categories": [
          {
            "id": "prop",
            "label": "Proportional",
            "color": "#2563eb",
            "short": "Prop"
          },
          {
            "id": "nonprop",
            "label": "Not Proportional",
            "color": "#6f3047",
            "short": "Not"
          }
        ],
        "items": [
          {
            "text": "y = 4x",
            "correct": "prop",
            "explanation": "The equation has the form y = kx, so the line passes through the origin."
          },
          {
            "text": "y = 4x + 1",
            "correct": "nonprop",
            "explanation": "The y-intercept is 1, so the line is linear but does not pass through the origin."
          },
          {
            "text": "A line through (0, 0) and (3, 12)",
            "correct": "prop",
            "explanation": "The line passes through the origin with a constant ratio of 4."
          },
          {
            "text": "A line through (0, 5) and (2, 9)",
            "correct": "nonprop",
            "explanation": "The line crosses the y-axis at 5, not at the origin."
          },
          {
            "text": "A taxi fare of $3 plus $2 per mile",
            "correct": "nonprop",
            "explanation": "The $3 starting fee means zero miles does not cost zero dollars."
          },
          {
            "text": "Earning $15 for every hour worked",
            "correct": "prop",
            "explanation": "Pay is 15 times the hours, and zero hours earns zero dollars."
          }
        ]
      }
    },
    {
      "keyTerms": [
        {
          "term": "Percent",
          "def": "A ratio comparing a quantity to 100; used in part = percent × whole."
        },
        {
          "term": "Percent Change",
          "def": "The change divided by the ORIGINAL amount, expressed as a percent: (change ÷ original) × 100."
        },
        {
          "term": "Successive Percents",
          "def": "Two percent changes applied in sequence; combine them by multiplying their decimal multipliers, not by adding or subtracting."
        },
        {
          "term": "Original Price Recovery",
          "def": "Finding the pre-discount price by dividing the sale price by (1 − discount rate), not by the discount rate itself."
        }
      ],
      "quickCheck": {
        "prompt": "A jacket is on sale at 25% off. A customer pays $64.80 after an 8% sales tax is applied to the sale price. What was the jacket's original price before any discount?",
        "answer": "Work backward. Remove the tax: $64.80 ÷ 1.08 = $60, the sale price. The sale price is 75% of the original, so original = $60 ÷ 0.75 = $80. Dividing by 0.75 (not by 0.25) recovers the original, and the two percent steps are undone in reverse order.",
        "hint": "Undo the operations in reverse: divide out the 1.08 tax multiplier first, then divide by (1 − 0.25) = 0.75, not by 0.25."
      },
      "example": "A teacher uses a school-supply sale: backpacks are 20% off, then a 5% coupon applies to the already-discounted price. Students compute 0.80 × 0.95 = 0.76, so the price is 76% of the original (a 24% total discount), not 75%, illustrating why successive percents are multiplied, not added.",
      "categorize": {
        "title": "Correct percent method or tested error?",
        "categories": [
          {
            "id": "correct",
            "label": "Correct Method",
            "color": "#3d6b3d",
            "short": "OK"
          },
          {
            "id": "error",
            "label": "Tested Error",
            "color": "#9a2929",
            "short": "Err"
          }
        ],
        "items": [
          {
            "text": "Percent change = (change ÷ original) × 100",
            "correct": "correct",
            "explanation": "The original is always the denominator; this is the defining formula for percent change."
          },
          {
            "text": "Percent change = (change ÷ new amount) × 100",
            "correct": "error",
            "explanation": "Dividing by the new amount is a common error; percent change always uses the original."
          },
          {
            "text": "25% off then 8% tax: multiply by 0.75, then by 1.08",
            "correct": "correct",
            "explanation": "Successive percents require multiplying the decimal multipliers in sequence."
          },
          {
            "text": "Treat 25% off followed by 8% tax as a net 17% off",
            "correct": "error",
            "explanation": "Subtracting the percents ignores compounding; you actually pay 0.75 × 1.08 = 0.81 of the original, a 19% net reduction."
          },
          {
            "text": "To find the original after 30% off, divide the sale price by 0.70",
            "correct": "correct",
            "explanation": "The sale price is 70% of the original, so dividing by 0.70 recovers it."
          },
          {
            "text": "To find the original after 30% off, divide the sale price by 0.30",
            "correct": "error",
            "explanation": "Dividing by the discount rate (0.30) is the heavily tested error and gives the wrong original."
          }
        ]
      }
    },
    {
      "keyTerms": [
        {
          "term": "Simple interest",
          "def": "Interest computed only on the original principal: I = Prt, with the rate as a decimal and the time in years."
        },
        {
          "term": "Principal",
          "def": "The original amount of money deposited or borrowed, before any interest is added."
        },
        {
          "term": "Commission",
          "def": "Pay calculated as a percent of the sales a person makes, often added to a base salary."
        },
        {
          "term": "Percent error",
          "def": "The size of an error compared with the true value: |estimate - actual| ÷ actual, written as a percent."
        }
      ],
      "quickCheck": {
        "prompt": "A salesperson earns $500 per week plus a 4% commission on sales. In a week with $6,000 in sales, a student reports the pay as $240. Is this correct? Explain the error if there is one.",
        "answer": "It is not correct. $240 is only the commission (0.04 × 6,000). Total pay adds the base salary: 500 + 240 = $740. The student stopped at an intermediate result.",
        "hint": "List every amount that makes up the week's pay before you compute."
      },
      "example": "A seventh-grade teacher measures the classroom door as 78 inches after a student estimated 72 inches. The class computes the percent error as 6 ÷ 78, about 7.7%, and discusses why the actual measurement, not the estimate, belongs in the denominator.",
      "categorize": {
        "title": "Percent Setups: Correct or Common Error?",
        "categories": [
          {
            "id": "correct",
            "label": "Correct Setup",
            "color": "#3d6b3d",
            "short": "OK"
          },
          {
            "id": "error",
            "label": "Common Error",
            "color": "#9a2929",
            "short": "Err"
          }
        ],
        "items": [
          {
            "text": "Interest on $800 at 5% for 3 years computed as 800 × 0.05 × 3",
            "correct": "correct",
            "explanation": "Principal × rate as a decimal × time in years gives $120 of simple interest."
          },
          {
            "text": "Interest on $800 at 5% for 3 years computed as 800 × 5 × 3",
            "correct": "error",
            "explanation": "The rate must be converted to a decimal first; 5% is 0.05, not 5."
          },
          {
            "text": "Percent error for an estimate of 45 when the actual value is 50, computed as 5 ÷ 50",
            "correct": "correct",
            "explanation": "The error of 5 is divided by the actual value, giving 10%."
          },
          {
            "text": "Percent error for an estimate of 45 when the actual value is 50, computed as 5 ÷ 45",
            "correct": "error",
            "explanation": "Percent error divides by the actual value (50), not by the estimate."
          },
          {
            "text": "Total pay with a $300 base and a 10% commission on $2,000 in sales, computed as 300 + 200",
            "correct": "correct",
            "explanation": "The commission is 10% of the sales ($200), and it is added to the base pay."
          },
          {
            "text": "A 15% tip on a $40 meal computed as 40 ÷ 0.15",
            "correct": "error",
            "explanation": "A percent of an amount is found by multiplying: 40 × 0.15 = $6."
          }
        ]
      }
    }
  ],
  "Rational & Real Numbers": [
    {
      "keyTerms": [
        {
          "term": "Common Denominator",
          "def": "A shared multiple of two denominators, required before fractions can be added or subtracted."
        },
        {
          "term": "Regrouping (Mixed Numbers)",
          "def": "Borrowing one whole and converting it to a fraction when the fractional part being subtracted is larger than the one above it."
        },
        {
          "term": "Reciprocal",
          "def": "A fraction's multiplicative inverse (numerator and denominator swapped); used as the second factor in fraction division."
        },
        {
          "term": "Fraction Division",
          "def": "a ÷ b answers 'how many groups of b fit in a?' and is computed by multiplying a by the reciprocal of b."
        }
      ],
      "quickCheck": {
        "prompt": "A recipe needs 4⅓ cups of flour. A student has already added 1¾ cups. How much more flour is needed? Show the regrouping step.",
        "answer": "Use twelfths: 4 4/12 − 1 9/12. Since 4/12 < 9/12, regroup one whole: 3 16/12 − 1 9/12 = 2 7/12 cups. Regrouping converts one whole (12/12) and adds it to the fraction so the subtraction is possible; skipping it produces the smaller-from-larger error.",
        "hint": "If the top fraction is smaller than the bottom one, borrow one whole, rewrite it over the common denominator, and add it to the top fraction before subtracting."
      },
      "example": "A teacher poses a sharing problem: three friends share ¾ of a pizza equally, so each gets ¾ ÷ 3 = ¾ × ⅓ = 3/12 = ¼. Students connect multiplying by the reciprocal to the idea of splitting ¾ into 3 equal groups and verify it with a fraction-circle model.",
      "categorize": {
        "title": "Which fraction operation does each step or rule belong to?",
        "categories": [
          {
            "id": "add_sub",
            "label": "Add / Subtract",
            "color": "#2563eb",
            "short": "+/-"
          },
          {
            "id": "mult",
            "label": "Multiply",
            "color": "#3d6b3d",
            "short": "x"
          },
          {
            "id": "div",
            "label": "Divide",
            "color": "#a14a1f",
            "short": "div"
          }
        ],
        "items": [
          {
            "text": "Find a common denominator before combining",
            "correct": "add_sub",
            "explanation": "Addition and subtraction require like denominators; only the numerators then combine."
          },
          {
            "text": "Multiply numerator by numerator and denominator by denominator",
            "correct": "mult",
            "explanation": "Fraction multiplication goes straight across both positions; no common denominator is needed."
          },
          {
            "text": "Multiply by the reciprocal of the second fraction",
            "correct": "div",
            "explanation": "Keep, change, flip: keep the dividend, change to multiplication, flip the divisor."
          },
          {
            "text": "Regroup a whole into the fraction when the top fraction is too small",
            "correct": "add_sub",
            "explanation": "Regrouping is needed during mixed-number subtraction, not in multiplication or division."
          },
          {
            "text": "Answer 'how many groups of the divisor fit in the dividend?'",
            "correct": "div",
            "explanation": "This is the conceptual meaning of fraction division, not multiplication."
          },
          {
            "text": "After matching denominators, combine only the numerators",
            "correct": "add_sub",
            "explanation": "Once denominators are equal, only the numerators are added or subtracted."
          }
        ]
      }
    },
    {
      "keyTerms": [
        {
          "term": "Rational Number",
          "def": "Any number writable as p/q with integers p and q and q ≠ 0; includes fractions, terminating and repeating decimals, and percents."
        },
        {
          "term": "Benchmark Fractions",
          "def": "Familiar reference fractions (¼, ½, ¾) used to estimate and order other fractions or decimals quickly."
        },
        {
          "term": "Terminating Decimal",
          "def": "A decimal that ends; occurs when the fraction in lowest terms has only 2s and 5s as denominator prime factors."
        },
        {
          "term": "Repeating Decimal",
          "def": "A decimal with a digit or block that repeats forever; occurs when the denominator has a prime factor other than 2 or 5."
        }
      ],
      "quickCheck": {
        "prompt": "Order from least to greatest: 0.62, 3/5, 63%, 5/8. Show your conversion strategy.",
        "answer": "Convert all to decimals: 3/5 = 0.60, 0.62 = 0.62, 5/8 = 0.625, 63% = 0.63. Ordered least to greatest: 3/5 (0.60) < 0.62 < 5/8 (0.625) < 63% (0.63). Converting every value to one common form before comparing prevents errors from reading numerators or percent symbols directly.",
        "hint": "Convert every value to a decimal first, then compare by place value; do not compare fractions, decimals, and percents in their original mixed forms."
      },
      "example": "A teacher hands students four cards: 0.7, 70%, 7/10, and 7/9. Students place each on a number line, confirm that 7/10 = 0.7 = 70% are the same value in three forms, and use the benchmark ¾ = 0.75 to reason that 7/9 (≈ 0.778, a repeating decimal) lands just above 0.75.",
      "categorize": {
        "title": "Terminating or repeating decimal?",
        "categories": [
          {
            "id": "term",
            "label": "Terminating",
            "color": "#3d6b3d",
            "short": "Term"
          },
          {
            "id": "rep",
            "label": "Repeating",
            "color": "#6f3047",
            "short": "Rep"
          }
        ],
        "items": [
          {
            "text": "¼ (denominator 4 = 2 × 2)",
            "correct": "term",
            "explanation": "Only factors of 2, so the decimal terminates at 0.25."
          },
          {
            "text": "⅓ (denominator 3)",
            "correct": "rep",
            "explanation": "3 is a prime other than 2 or 5, producing 0.333… (repeating)."
          },
          {
            "text": "7/20 (denominator 20 = 2 × 2 × 5)",
            "correct": "term",
            "explanation": "Denominator factors are only 2s and 5s, so the decimal terminates at 0.35."
          },
          {
            "text": "5/6 (denominator 6 = 2 × 3)",
            "correct": "rep",
            "explanation": "The factor of 3 forces a repeating decimal, 0.8333…"
          },
          {
            "text": "3/8 (denominator 8 = 2 × 2 × 2)",
            "correct": "term",
            "explanation": "A pure power of 2, so the decimal terminates at 0.375."
          },
          {
            "text": "2/7 (denominator 7)",
            "correct": "rep",
            "explanation": "7 is a prime other than 2 or 5, producing the repeating decimal 0.285714…"
          }
        ]
      }
    },
    {
      "keyTerms": [
        {
          "term": "Integers",
          "def": "The whole numbers and their negatives (…, −2, −1, 0, 1, 2, …), ordered by position on a number line."
        },
        {
          "term": "Absolute Value",
          "def": "A number's distance from zero on the number line, always non-negative, written |n|."
        },
        {
          "term": "Subtracting a Negative",
          "def": "Rewriting subtraction as adding the opposite: a − (−b) = a + b."
        },
        {
          "term": "Number-Line Order",
          "def": "Numbers are ordered by position on the number line; farther left means less, regardless of absolute value."
        }
      ],
      "quickCheck": {
        "prompt": "At sunrise the temperature was −5°F. By noon it had risen 12 degrees, and by sunset it had dropped 9 degrees from the noon temperature. A student says the sunset temperature equals the sunrise temperature. Is the student correct? Show each step.",
        "answer": "Sunrise: −5°F. Noon: −5 + 12 = 7°F. Sunset: 7 − 9 = −2°F. The sunset temperature is −2°F, not −5°F, so the student is incorrect. The student treated a 9-degree drop as a return to the start; each change must be applied to the current value, not the original.",
        "hint": "Apply each change to the most recent temperature, not to the starting value. Move step by step along the number line."
      },
      "example": "A teacher shows a number line of elevations: sea level (0 ft), a valley at −180 ft, and a peak at 340 ft. Students find the difference in elevation as 340 − (−180) = 340 + 180 = 520 ft, connecting subtracting a negative to adding its opposite in a real-world context.",
      "categorize": {
        "title": "Does each statement correctly reflect number-line order or signed-number rules?",
        "categories": [
          {
            "id": "true",
            "label": "Correct Statement",
            "color": "#3d6b3d",
            "short": "True"
          },
          {
            "id": "false",
            "label": "Incorrect Statement",
            "color": "#9a2929",
            "short": "False"
          }
        ],
        "items": [
          {
            "text": "−0.8 < −¾ because −0.8 lies farther left on the number line",
            "correct": "true",
            "explanation": "−0.8 = −0.80 and −¾ = −0.75, so −0.8 is farther left and is the smaller value."
          },
          {
            "text": "−7 > −3 because 7 is larger than 3",
            "correct": "false",
            "explanation": "Absolute value does not set order for negatives; −7 is farther left, so −7 < −3."
          },
          {
            "text": "|−9| > |−4| because −9 is farther from zero",
            "correct": "true",
            "explanation": "Absolute value is distance from zero: 9 > 4, so |−9| > |−4|."
          },
          {
            "text": "−5 − (−9) = −14 because both numbers are negative",
            "correct": "false",
            "explanation": "Subtracting −9 means adding +9: −5 + 9 = 4, not −14."
          },
          {
            "text": "A bank balance of −$12 is less than a balance of −$3",
            "correct": "true",
            "explanation": "−12 lies farther left than −3, so it is the smaller value (a larger debt)."
          },
          {
            "text": "−½ > −¼ because halves are larger pieces than fourths",
            "correct": "false",
            "explanation": "For negatives, larger absolute value means farther left: −½ = −0.5 < −¼ = −0.25."
          }
        ]
      }
    },
    {
      "keyTerms": [
        {
          "term": "Exponent",
          "def": "For a positive whole-number exponent, the number of times the base is used as a factor, as the 3 in 2³ = 2 × 2 × 2; zero and negative exponents are defined so that the same rules keep working."
        },
        {
          "term": "Negative exponent",
          "def": "An exponent that indicates a reciprocal: a⁻ⁿ = 1/aⁿ for any nonzero a."
        },
        {
          "term": "Zero exponent",
          "def": "Any nonzero number raised to the zero power equals 1."
        },
        {
          "term": "Scientific notation",
          "def": "A number written as a coefficient of at least 1 and less than 10 multiplied by a power of 10."
        }
      ],
      "quickCheck": {
        "prompt": "A student simplifies 2³ × 2⁴ as 2¹². Is this correct? Explain the error if there is one.",
        "answer": "It is not correct. Multiplying powers of the same base adds the exponents: 2³ × 2⁴ = 2⁷ = 128. Exponents are multiplied only when a power is raised to a power, as in (2³)⁴ = 2¹².",
        "hint": "Write out the repeated factors. How many 2s are being multiplied in all?"
      },
      "example": "An eighth-grade science class compares the width of a human hair, about 7 × 10⁻⁵ meters, with the width of a red blood cell, about 7 × 10⁻⁶ meters. The teacher asks which is larger and by what factor, and students use the exponents to see that the hair is 10 times as wide.",
      "categorize": {
        "title": "Exponent Work: Correct or Common Error?",
        "categories": [
          {
            "id": "correct",
            "label": "Correct",
            "color": "#3d6b3d",
            "short": "OK"
          },
          {
            "id": "error",
            "label": "Common Error",
            "color": "#9a2929",
            "short": "Err"
          }
        ],
        "items": [
          {
            "text": "5² × 5³ = 5⁵",
            "correct": "correct",
            "explanation": "Multiplying powers of the same base adds the exponents: 2 + 3 = 5."
          },
          {
            "text": "(3²)³ = 3⁵",
            "correct": "error",
            "explanation": "A power raised to a power multiplies the exponents: (3²)³ = 3⁶."
          },
          {
            "text": "7⁰ = 1",
            "correct": "correct",
            "explanation": "Any nonzero number raised to the zero power is 1."
          },
          {
            "text": "2⁻³ = -8",
            "correct": "error",
            "explanation": "A negative exponent means a reciprocal: 2⁻³ = 1/8."
          },
          {
            "text": "6,400,000 = 6.4 × 10⁶",
            "correct": "correct",
            "explanation": "The decimal point moves 6 places, and the coefficient 6.4 is between 1 and 10."
          },
          {
            "text": "0.0031 = 3.1 × 10³",
            "correct": "error",
            "explanation": "A number less than 1 needs a negative exponent: 0.0031 = 3.1 × 10⁻³."
          }
        ]
      }
    },
    {
      "keyTerms": [
        {
          "term": "Square root",
          "def": "A number that, multiplied by itself, gives the original number; the symbol √ names the nonnegative square root."
        },
        {
          "term": "Cube root",
          "def": "A number that, used as a factor three times, gives the original number; the cube root of 64 is 4."
        },
        {
          "term": "Perfect square",
          "def": "The square of a whole number, such as 1, 4, 9, 16, 25, 36, and 49."
        },
        {
          "term": "Radical",
          "def": "An expression that contains a root symbol, such as √12, which simplifies to 2√3."
        }
      ],
      "quickCheck": {
        "prompt": "A student says √36 = 18 because \"the square root is half.\" How should the claim be corrected?",
        "answer": "√36 = 6, because 6 × 6 = 36. Halving answers a different question (what number added to itself makes 36). A square root asks what number multiplied by itself gives 36.",
        "hint": "Check the claim by squaring the proposed answer."
      },
      "example": "A teacher gives students 20 square tiles and asks for the largest square they can build. Students build a 4 by 4 square with 4 tiles left over and see that a 5 by 5 square needs 25, so the side of a square with an area of 20 is between 4 and 5, which is the meaning of √20.",
      "categorize": {
        "title": "Roots: True or False?",
        "categories": [
          {
            "id": "true",
            "label": "True",
            "color": "#3d6b3d",
            "short": "T"
          },
          {
            "id": "false",
            "label": "False",
            "color": "#9a2929",
            "short": "F"
          }
        ],
        "items": [
          {
            "text": "√81 = 9",
            "correct": "true",
            "explanation": "9 × 9 = 81, so 9 is the positive square root of 81."
          },
          {
            "text": "√50 = 25",
            "correct": "false",
            "explanation": "Halving is not taking a root; √50 is a little more than 7, since 7² = 49."
          },
          {
            "text": "The cube root of 27 is 3",
            "correct": "true",
            "explanation": "3 × 3 × 3 = 27."
          },
          {
            "text": "x² = 16 has only one solution, x = 4",
            "correct": "false",
            "explanation": "Both 4 and -4 square to 16, so the equation has two solutions."
          },
          {
            "text": "√30 is between 5 and 6",
            "correct": "true",
            "explanation": "25 < 30 < 36, so the root lies between 5 and 6."
          },
          {
            "text": "√18 = 9√2",
            "correct": "false",
            "explanation": "√18 = √9 × √2 = 3√2; the perfect square 9 comes out as 3."
          }
        ]
      }
    },
    {
      "keyTerms": [
        {
          "term": "Rational number",
          "def": "A number that can be written as a ratio of two integers with a nonzero denominator; its decimal terminates or repeats."
        },
        {
          "term": "Irrational number",
          "def": "A number that cannot be written as a ratio of two integers; its decimal never terminates and never repeats."
        },
        {
          "term": "Repeating decimal",
          "def": "A decimal in which a digit or block of digits repeats without end, such as 0.3636...; every repeating decimal is rational."
        },
        {
          "term": "Rational approximation",
          "def": "A rational number used to estimate an irrational one, such as 3.14 for π or 1.41 for √2."
        }
      ],
      "quickCheck": {
        "prompt": "A student claims that 22/7 is irrational because it equals π. What is wrong with the claim?",
        "answer": "22/7 is a ratio of two integers, so it is rational; its decimal, 3.142857..., repeats. It is only an approximation of π, which is about 3.14159 and is irrational.",
        "hint": "Apply the definition directly: can 22/7 be written as a ratio of two integers?"
      },
      "example": "An eighth-grade teacher has students divide 1 by 3, 2 by 11, and 5 by 8 on calculators and sort the results into decimals that stop and decimals that repeat. Students then enter √2 and look for a repeating block, which opens the discussion of numbers that are not ratios of integers.",
      "categorize": {
        "title": "Rational or Irrational?",
        "categories": [
          {
            "id": "rat",
            "label": "Rational",
            "color": "#3d6b3d",
            "short": "Rat"
          },
          {
            "id": "irr",
            "label": "Irrational",
            "color": "#6f3047",
            "short": "Irr"
          }
        ],
        "items": [
          {
            "text": "0.75",
            "correct": "rat",
            "explanation": "A terminating decimal; it equals 3/4."
          },
          {
            "text": "√7",
            "correct": "irr",
            "explanation": "7 is not a perfect square, so its square root cannot be written as a ratio of integers."
          },
          {
            "text": "0.1666...",
            "correct": "rat",
            "explanation": "A repeating decimal; it equals 1/6."
          },
          {
            "text": "π",
            "correct": "irr",
            "explanation": "The decimal form of π never terminates and never repeats."
          },
          {
            "text": "√64",
            "correct": "rat",
            "explanation": "64 is a perfect square, so √64 = 8."
          },
          {
            "text": "√15",
            "correct": "irr",
            "explanation": "15 is not a perfect square, so its square root is irrational."
          }
        ]
      }
    }
  ],
  "Algebra & Functions": [
    {
      "keyTerms": [
        {
          "term": "Term",
          "def": "A part of an expression separated from other parts by addition or subtraction, such as 3x², -2x, and 5 in 3x² - 2x + 5."
        },
        {
          "term": "Coefficient",
          "def": "The numerical factor of a term that contains a variable, such as the 3 in 3x²."
        },
        {
          "term": "Like terms",
          "def": "Terms that have the same variables raised to the same powers and can therefore be combined; constants are like terms too."
        },
        {
          "term": "Polynomial",
          "def": "A sum of terms, each a number times a whole-number power of a variable, such as 2x² - 6x + 6."
        }
      ],
      "quickCheck": {
        "prompt": "A student simplifies (5x + 4) - (2x - 3) as 3x + 1. Is this correct? Explain the error if there is one.",
        "answer": "It is not correct. The subtraction applies to both terms of the second expression: 5x + 4 - 2x + 3 = 3x + 7. The student subtracted 3 instead of subtracting -3.",
        "hint": "Rewrite the subtraction as adding the opposite of every term in the second set of parentheses."
      },
      "example": "A teacher models (x + 3)(x + 2) with algebra tiles arranged as a rectangle with side lengths x + 3 and x + 2. Students count one x² tile, five x tiles, and six unit tiles, and connect each region of the rectangle to a partial product in x² + 5x + 6.",
      "categorize": {
        "title": "Equivalent or Not Equivalent?",
        "categories": [
          {
            "id": "eq",
            "label": "Equivalent",
            "color": "#3d6b3d",
            "short": "Eq"
          },
          {
            "id": "not",
            "label": "Not Equivalent",
            "color": "#9a2929",
            "short": "Not"
          }
        ],
        "items": [
          {
            "text": "2x + 3x and 5x",
            "correct": "eq",
            "explanation": "Both are x-terms, so the coefficients add."
          },
          {
            "text": "2x + 3 and 5x",
            "correct": "not",
            "explanation": "2x and 3 are not like terms and cannot be combined."
          },
          {
            "text": "(x + 4)(x + 1) and x² + 5x + 4",
            "correct": "eq",
            "explanation": "Distributing gives x² + x + 4x + 4 = x² + 5x + 4."
          },
          {
            "text": "(x + 3)² and x² + 9",
            "correct": "not",
            "explanation": "(x + 3)(x + 3) = x² + 6x + 9; the middle term is missing."
          },
          {
            "text": "4(x - 2) - (x - 1) and 3x - 7",
            "correct": "eq",
            "explanation": "4x - 8 - x + 1 = 3x - 7."
          },
          {
            "text": "x² + x² and x⁴",
            "correct": "not",
            "explanation": "Adding like terms adds the coefficients: x² + x² = 2x²."
          }
        ]
      }
    },
    {
      "keyTerms": [
        {
          "term": "Inverse operations",
          "def": "Operations that undo each other (addition/subtraction, multiplication/division) used to isolate a variable when solving equations."
        },
        {
          "term": "Distributive property",
          "def": "Multiplying a factor across each term inside parentheses: a(b + c) = ab + ac, applied before collecting like terms."
        },
        {
          "term": "Like terms",
          "def": "Terms with identical variable parts that can be combined by adding or subtracting their coefficients."
        },
        {
          "term": "Two-step equation",
          "def": "An equation requiring two inverse operations to isolate the variable, such as b + rx = total."
        }
      ],
      "quickCheck": {
        "prompt": "A plumber charges a $45 flat fee plus $30 per hour. A customer's bill was $135. A student sets up 30x = 135 and solves for x = 4.5 hours. Is this correct? Explain the error if there is one.",
        "answer": "The student's setup is incorrect. The equation should be 45 + 30x = 135. The student divided the entire total by the hourly rate, skipping the step of subtracting the fixed fee first. The correct solution is 30x = 90, so x = 3 hours.",
        "hint": "Think about the two-step structure: a fixed amount plus a rate times time equals the total. Which part must be removed before you can divide?"
      },
      "example": "During a lesson on multi-step problems, a 6th-grade teacher writes 3(x - 4) = 15 on the board. A student simplifies to 3x - 4 = 15, a common distribution error. The teacher has the class check both versions by substituting x = 9 to see which side produces 15, reinforcing that the 3 must multiply every term inside the parentheses.",
      "categorize": {
        "title": "Solving Steps: Correct or Common Error?",
        "categories": [
          {
            "id": "correct",
            "label": "Correct Step",
            "color": "#3d6b3d",
            "short": "OK"
          },
          {
            "id": "error",
            "label": "Common Error",
            "color": "#9a2929",
            "short": "ERR"
          }
        ],
        "items": [
          {
            "text": "Expanding 2(x + 5) as 2x + 10",
            "correct": "correct",
            "explanation": "Distributing 2 across both terms inside the parentheses is the correct application of the distributive property."
          },
          {
            "text": "Expanding 4(x - 3) as 4x - 3",
            "correct": "error",
            "explanation": "The 4 must multiply both x and 3; the correct expansion is 4x - 12, not 4x - 3."
          },
          {
            "text": "Solving 2x + 6 = 20 by first subtracting 6 from both sides",
            "correct": "correct",
            "explanation": "Subtracting the constant term first is the correct first inverse operation in a two-step equation."
          },
          {
            "text": "Solving 5 + 10x = 55 by dividing the whole total (55 ÷ 10 = 5.5)",
            "correct": "error",
            "explanation": "The fixed fee of 5 must be subtracted first; dividing 55 by 10 ignores the constant and gives the wrong answer."
          },
          {
            "text": "Checking x = 3 in 2x + 4 = 10 by substituting to get 10 = 10",
            "correct": "correct",
            "explanation": "Substitution is the correct verification strategy and confirms the solution is accurate."
          },
          {
            "text": "Combining 3x and 7 into 10x because both appear in the same equation",
            "correct": "error",
            "explanation": "3x and 7 are not like terms; only terms with the same variable part can be combined."
          }
        ]
      }
    },
    {
      "keyTerms": [
        {
          "term": "Inequality",
          "def": "A statement that two expressions are related by <, >, ≤, or ≥; its solution is usually a set of values."
        },
        {
          "term": "System of equations",
          "def": "Two or more equations considered together; a solution must satisfy every equation in the system."
        },
        {
          "term": "Substitution",
          "def": "Solving a system by replacing one variable with an equivalent expression from the other equation."
        },
        {
          "term": "Elimination",
          "def": "Solving a system by adding or subtracting the equations so that one variable drops out."
        }
      ],
      "quickCheck": {
        "prompt": "A student solves the system x + y = 10 and x - y = 4 and reports the answer as x = 7. What is missing, and what is the full solution?",
        "answer": "The solution of a system is a pair of values. Adding the equations gives 2x = 14, so x = 7, and substituting gives y = 3. The solution is (7, 3), which satisfies both equations: 7 + 3 = 10 and 7 - 3 = 4.",
        "hint": "How many unknowns does the system have?"
      },
      "example": "A teacher poses this problem: a farmer has chickens and goats, 12 animals and 34 legs in all. Students first guess and check with a table, then write c + g = 12 and 2c + 4g = 34, and see that the table and the equations lead to the same answer: 7 chickens and 5 goats.",
      "categorize": {
        "title": "Reverse the Symbol or Keep It?",
        "categories": [
          {
            "id": "rev",
            "label": "Reverse the Symbol",
            "color": "#a14a1f",
            "short": "Rev"
          },
          {
            "id": "keep",
            "label": "Keep the Symbol",
            "color": "#2563eb",
            "short": "Keep"
          }
        ],
        "items": [
          {
            "text": "Dividing both sides of -2x < 8 by -2",
            "correct": "rev",
            "explanation": "Dividing by a negative number reverses the symbol: x > -4."
          },
          {
            "text": "Subtracting 5 from both sides of x + 5 > 9",
            "correct": "keep",
            "explanation": "Adding or subtracting never changes the direction of an inequality."
          },
          {
            "text": "Multiplying both sides of -x/3 ≥ 2 by -3",
            "correct": "rev",
            "explanation": "Multiplying by a negative number reverses the symbol: x ≤ -6."
          },
          {
            "text": "Dividing both sides of 4x ≤ -12 by 4",
            "correct": "keep",
            "explanation": "The divisor is positive, so the symbol stays; a negative result does not matter."
          },
          {
            "text": "Adding 7 to both sides of x - 7 < -1",
            "correct": "keep",
            "explanation": "Adding the same number to both sides keeps the symbol."
          },
          {
            "text": "Dividing both sides of -5x ≥ -20 by -5",
            "correct": "rev",
            "explanation": "Dividing by a negative number reverses the symbol: x ≤ 4."
          }
        ]
      }
    },
    {
      "keyTerms": [
        {
          "term": "Quadratic expression",
          "def": "A polynomial whose highest power of the variable is 2, such as x² - 5x - 14."
        },
        {
          "term": "Factored form",
          "def": "A quadratic written as a product of two binomials, such as (x - 7)(x + 2)."
        },
        {
          "term": "Zero product property",
          "def": "If a product equals zero, then at least one of its factors must equal zero."
        },
        {
          "term": "Zeros of a function",
          "def": "The input values that make the function equal zero; on a graph, the x-values where it meets the x-axis."
        }
      ],
      "quickCheck": {
        "prompt": "A student solves (x - 4)(x + 6) = 0 and writes x = -4 and x = 6. Is this correct? Explain the error if there is one.",
        "answer": "It is not correct. Each factor is set equal to zero: x - 4 = 0 gives x = 4, and x + 6 = 0 gives x = -6. The student copied the numbers from the factors without solving, which reverses both signs.",
        "hint": "What value of x makes the first factor equal zero?"
      },
      "example": "A teacher asks students to find the dimensions of a rectangular garden with an area of 24 square feet whose length is 2 feet more than its width. Students write w(w + 2) = 24, rewrite it as w² + 2w - 24 = 0, factor to (w + 6)(w - 4) = 0, and discuss why only w = 4 makes sense for a width.",
      "categorize": {
        "title": "Factoring: Correct or Common Error?",
        "categories": [
          {
            "id": "correct",
            "label": "Correct",
            "color": "#3d6b3d",
            "short": "OK"
          },
          {
            "id": "error",
            "label": "Common Error",
            "color": "#9a2929",
            "short": "Err"
          }
        ],
        "items": [
          {
            "text": "x² + 7x + 12 = (x + 3)(x + 4)",
            "correct": "correct",
            "explanation": "3 × 4 = 12 and 3 + 4 = 7."
          },
          {
            "text": "x² - x - 6 = (x - 2)(x + 3)",
            "correct": "error",
            "explanation": "This product has +x as its middle term; the correct factors are (x - 3)(x + 2)."
          },
          {
            "text": "x² - 9 = (x - 3)(x + 3)",
            "correct": "correct",
            "explanation": "A difference of squares: the middle terms -3x and +3x cancel."
          },
          {
            "text": "x² + 5x + 6 = (x + 1)(x + 6)",
            "correct": "error",
            "explanation": "1 and 6 multiply to 6 but add to 7; the correct factors are (x + 2)(x + 3)."
          },
          {
            "text": "x² + 4 = (x + 2)²",
            "correct": "error",
            "explanation": "(x + 2)² = x² + 4x + 4; a sum of squares does not factor this way."
          },
          {
            "text": "x² - 8x + 15 = (x - 3)(x - 5)",
            "correct": "correct",
            "explanation": "-3 × -5 = 15 and -3 + -5 = -8."
          }
        ]
      }
    },
    {
      "keyTerms": [
        {
          "term": "Function",
          "def": "A relation where each input value maps to exactly one output value."
        },
        {
          "term": "Rate of change (slope)",
          "def": "The constant difference in outputs per constant difference in inputs in a linear function; the m in y = mx + b."
        },
        {
          "term": "y-intercept",
          "def": "The value of y when x = 0, represented as b in y = mx + b; found by substituting a known input-output pair."
        },
        {
          "term": "Proportional function",
          "def": "A linear function of the form y = mx where b = 0; its graph passes through the origin."
        }
      ],
      "quickCheck": {
        "prompt": "A table shows: x = 1, y = 5; x = 2, y = 8; x = 3, y = 11; x = 4, y = 14. A student writes the rule as y = 3x. Is this correct? What is the actual rule, and how do you find it?",
        "answer": "The rule y = 3x is incorrect. The constant difference between outputs is 3 (the rate of change), so m = 3. Substituting the pair (1, 5) into y = 3x + b gives 5 = 3 + b, so b = 2. The correct rule is y = 3x + 2. The student identified the slope but forgot to find the y-intercept.",
        "hint": "Check whether the table is proportional by testing if every (x, y) pair satisfies y = mx with no leftover constant. If x = 1 gives y = 5, does 3(1) = 5?"
      },
      "example": "A 5th-grade teacher gives students a table of values for a school store: each pencil costs $0.25, and there is a $1.00 one-time membership fee. Students find the constant difference of $0.25 (slope), then substitute one pair to find the $1.00 y-intercept, building the rule y = 0.25x + 1 before graphing to confirm the non-origin intercept distinguishes it from a proportional relationship.",
      "categorize": {
        "title": "Proportional or Non-Proportional Function?",
        "categories": [
          {
            "id": "proportional",
            "label": "Proportional (b = 0)",
            "color": "#2563eb",
            "short": "PROP"
          },
          {
            "id": "nonprop",
            "label": "Non-Proportional (b ≠ 0)",
            "color": "#6f3047",
            "short": "N-P"
          }
        ],
        "items": [
          {
            "text": "y = 4x (graph passes through the origin)",
            "correct": "proportional",
            "explanation": "When b = 0, the function is proportional and its graph passes through the origin."
          },
          {
            "text": "A taxi charges $2 per mile with no base fee",
            "correct": "proportional",
            "explanation": "No fixed fee means b = 0, so cost = 2m is a proportional relationship."
          },
          {
            "text": "y = 3x + 5",
            "correct": "nonprop",
            "explanation": "The y-intercept b = 5 means the graph does not pass through the origin; the relationship is not proportional."
          },
          {
            "text": "A gym charges $10 per month plus a $30 sign-up fee",
            "correct": "nonprop",
            "explanation": "The fixed $30 fee means b = 30 ≠ 0, making cost = 10m + 30 a non-proportional linear function."
          },
          {
            "text": "A table where x doubles and y always doubles (e.g., (2,6), (4,12), (6,18))",
            "correct": "proportional",
            "explanation": "Constant ratio y/x = 3 and no constant term confirms a proportional relationship y = 3x."
          }
        ]
      }
    },
    {
      "keyTerms": [
        {
          "term": "Function notation",
          "def": "Writing f(x) for the output of the function f when the input is x; f(3) means the output for the input 3."
        },
        {
          "term": "Domain",
          "def": "The set of all input values for which a function is defined or makes sense in context."
        },
        {
          "term": "Range",
          "def": "The set of all output values a function produces from its domain."
        },
        {
          "term": "Intercepts",
          "def": "The points where a graph meets the axes: the y-intercept is at f(0), and the x-intercepts are at the zeros."
        }
      ],
      "quickCheck": {
        "prompt": "For g(x) = 5 - x², a student computes g(3) = 5 - 6 = -1. Is this correct? Explain the error if there is one.",
        "answer": "It is not correct. The student doubled 3 instead of squaring it. g(3) = 5 - 3² = 5 - 9 = -4.",
        "hint": "What does the exponent 2 tell you to do with the input?"
      },
      "example": "A teacher draws a \"function machine\": students drop in 1, 2, and 3 and record the outputs 4, 7, and 10. The class names the rule f(x) = 3x + 1, then discusses what the domain would be if the machine counted the wheels on x tricycles plus one spare wheel.",
      "categorize": {
        "title": "Domain or Range?",
        "categories": [
          {
            "id": "dom",
            "label": "Domain",
            "color": "#2563eb",
            "short": "Dom"
          },
          {
            "id": "ran",
            "label": "Range",
            "color": "#a14a1f",
            "short": "Rng"
          }
        ],
        "items": [
          {
            "text": "The set of all possible input values",
            "correct": "dom",
            "explanation": "Inputs make up the domain."
          },
          {
            "text": "The set of all possible output values",
            "correct": "ran",
            "explanation": "Outputs make up the range."
          },
          {
            "text": "For a ticket-cost function C(n), the numbers of tickets that can be bought",
            "correct": "dom",
            "explanation": "The number of tickets is the input n."
          },
          {
            "text": "For a ticket-cost function C(n), the total costs that can result",
            "correct": "ran",
            "explanation": "The cost is the output C(n)."
          },
          {
            "text": "The x-values a graph covers from left to right",
            "correct": "dom",
            "explanation": "x-values are inputs."
          },
          {
            "text": "The y-values a graph covers from bottom to top",
            "correct": "ran",
            "explanation": "y-values are outputs."
          }
        ]
      }
    },
    {
      "keyTerms": [
        {
          "term": "Linear function",
          "def": "A function with a constant rate of change; equal steps in x add the same amount to y."
        },
        {
          "term": "Exponential function",
          "def": "A function that multiplies by a constant factor over equal steps in x, such as doubling each hour."
        },
        {
          "term": "Growth factor",
          "def": "The constant ratio between successive outputs of an exponential function; a factor of 2 means doubling."
        },
        {
          "term": "Quadratic function",
          "def": "A function whose highest power is 2; its graph is a parabola with a single turning point."
        }
      ],
      "quickCheck": {
        "prompt": "A table shows x = 0, 1, 2, 3 and y = 5, 10, 20, 40. A student calls the relationship linear \"because y keeps going up.\" Is the student correct?",
        "answer": "No. The differences are 5, 10, and 20, which are not constant, so the relationship is not linear. Each y-value is 2 times the one before, a constant ratio, so the relationship is exponential, with a starting value of 5 and a growth factor of 2.",
        "hint": "Compare the differences between successive y-values, then compare their ratios."
      },
      "example": "A teacher offers the class two allowance plans for a month: $10 every day, or 1 cent on the first day with the amount doubling each day. Students predict, then build both tables in a spreadsheet and find that the doubling plan passes $10 a day on day 11 and passes the first plan's total before the month ends.",
      "categorize": {
        "title": "Linear or Exponential?",
        "categories": [
          {
            "id": "lin",
            "label": "Linear",
            "color": "#2563eb",
            "short": "Lin"
          },
          {
            "id": "exp",
            "label": "Exponential",
            "color": "#a14a1f",
            "short": "Exp"
          }
        ],
        "items": [
          {
            "text": "A plant grows 2 cm each week",
            "correct": "lin",
            "explanation": "The same amount is added each week."
          },
          {
            "text": "The number of people who know a rumor triples each day",
            "correct": "exp",
            "explanation": "The amount is multiplied by the same factor, 3, each day."
          },
          {
            "text": "Outputs of 4, 7, 10, 13 for x = 1, 2, 3, 4",
            "correct": "lin",
            "explanation": "The differences are constant: 3 each time."
          },
          {
            "text": "Outputs of 2, 6, 18, 54 for x = 1, 2, 3, 4",
            "correct": "exp",
            "explanation": "The ratios are constant: each output is 3 times the one before."
          },
          {
            "text": "A car loses 15% of its value each year",
            "correct": "exp",
            "explanation": "Each year the value is multiplied by 0.85, a constant factor."
          },
          {
            "text": "A phone plan costs $30 a month plus $5 per gigabyte",
            "correct": "lin",
            "explanation": "Each gigabyte adds the same $5."
          }
        ]
      }
    }
  ],
  "Geometry & Measurement": [
    {
      "keyTerms": [
        {
          "term": "Parallelogram",
          "def": "A quadrilateral with two pairs of parallel sides; rectangles, rhombuses, and squares are all parallelograms."
        },
        {
          "term": "Rhombus",
          "def": "A parallelogram with four congruent sides; a square is a rhombus with four right angles."
        },
        {
          "term": "Supplementary angles",
          "def": "Two angles whose measures sum to 180°; complementary angles sum to 90°."
        },
        {
          "term": "Line of symmetry",
          "def": "A line that divides a figure into two halves that match exactly when the figure is folded along it."
        }
      ],
      "quickCheck": {
        "prompt": "A student says, \"A square is not a rectangle because a rectangle has two long sides and two short sides.\" How should a teacher respond?",
        "answer": "A rectangle is defined as a quadrilateral with four right angles; nothing in the definition requires unequal sides. A square has four right angles, so it is a rectangle, one with the extra property of four equal sides. The student is defining the category by its most familiar example.",
        "hint": "Start from the definition of a rectangle, not from a typical picture of one."
      },
      "example": "Third graders sort a set of quadrilateral cutouts into overlapping hoops labeled \"four right angles\" and \"four equal sides.\" When the squares land in the overlap, the teacher asks what that placement says about whether a square is a rectangle, a rhombus, or both.",
      "categorize": {
        "title": "Always True or Not Always True?",
        "categories": [
          {
            "id": "always",
            "label": "Always True",
            "color": "#3d6b3d",
            "short": "Yes"
          },
          {
            "id": "not",
            "label": "Not Always True",
            "color": "#9a2929",
            "short": "No"
          }
        ],
        "items": [
          {
            "text": "A square is a rhombus",
            "correct": "always",
            "explanation": "Every square has four congruent sides, which is the definition of a rhombus."
          },
          {
            "text": "A rectangle is a square",
            "correct": "not",
            "explanation": "A rectangle needs four right angles but not four congruent sides."
          },
          {
            "text": "A parallelogram has two pairs of parallel sides",
            "correct": "always",
            "explanation": "That is the definition of a parallelogram."
          },
          {
            "text": "A rhombus has four right angles",
            "correct": "not",
            "explanation": "Only a rhombus that is also a square has right angles."
          },
          {
            "text": "Vertical angles are equal",
            "correct": "always",
            "explanation": "Angles opposite each other at an intersection always have the same measure."
          },
          {
            "text": "Supplementary angles are equal",
            "correct": "not",
            "explanation": "They sum to 180°, and they are equal only when both are 90°."
          }
        ]
      }
    },
    {
      "keyTerms": [
        {
          "term": "Perimeter",
          "def": "The total length of a figure's boundary, measured in linear units such as cm or ft."
        },
        {
          "term": "Area",
          "def": "The measure of the interior region of a figure, expressed in square units such as cm² or ft²."
        },
        {
          "term": "Composite figure",
          "def": "A shape formed by combining two or more basic geometric figures; its area is found by decomposing and summing parts."
        },
        {
          "term": "Circumference",
          "def": "The perimeter of a circle, calculated as C = πd or C = 2πr, measured in linear units."
        }
      ],
      "quickCheck": {
        "prompt": "A student calculates the area of a circle with diameter 10 cm using A = π(10)² = 100π cm². What error did the student make, and what is the correct area?",
        "answer": "The student used the diameter (10 cm) in place of the radius. The radius is half the diameter, so r = 5 cm. The correct area is A = π(5)² = 25π cm². Squaring the diameter instead of the radius quadruples the area, a classic and specifically tested mistake.",
        "hint": "The area formula requires the radius, not the diameter. How does the radius relate to a given diameter of 10 cm, and what happens to the result when you square twice the correct value?"
      },
      "example": "A 4th-grade class is designing a school garden consisting of a rectangle (8 ft × 5 ft) with a right triangle attached to one end (base 5 ft, height 3 ft). Students decompose the composite figure, calculate each area separately (40 ft² and 7.5 ft²), then add them to find the total of 47.5 ft², reinforcing that area answers use square units while any fencing needed would use the perimeter in linear units.",
      "categorize": {
        "title": "Linear Units or Square Units?",
        "categories": [
          {
            "id": "linear",
            "label": "Linear Units",
            "color": "#2563eb",
            "short": "LIN"
          },
          {
            "id": "square",
            "label": "Square Units",
            "color": "#a14a1f",
            "short": "SQ"
          }
        ],
        "items": [
          {
            "text": "The length of fencing needed around a rectangular yard",
            "correct": "linear",
            "explanation": "Fencing covers the perimeter, a boundary length, measured in linear units like feet."
          },
          {
            "text": "The amount of carpet needed to cover a classroom floor",
            "correct": "square",
            "explanation": "Carpet covers the interior area of the floor, measured in square units like ft²."
          },
          {
            "text": "The circumference of a circular track",
            "correct": "linear",
            "explanation": "Circumference is the perimeter of a circle, a length, expressed in linear units."
          },
          {
            "text": "The space inside a triangular garden plot",
            "correct": "square",
            "explanation": "Interior space is area, calculated with A = (1/2)bh and measured in square units."
          },
          {
            "text": "The border of a bulletin board to be framed with trim",
            "correct": "linear",
            "explanation": "Trim runs along the perimeter of the board, a one-dimensional boundary measured in linear units."
          },
          {
            "text": "The amount of paint needed to cover a parallelogram-shaped wall section",
            "correct": "square",
            "explanation": "Paint covers surface area; A = bh for a parallelogram and is expressed in square units."
          }
        ]
      }
    },
    {
      "keyTerms": [
        {
          "term": "Volume",
          "def": "The amount of three-dimensional space a solid occupies, measured in cubic units such as cm³ or ft³."
        },
        {
          "term": "Surface area",
          "def": "The total area of all faces of a three-dimensional figure, measured in square units."
        },
        {
          "term": "Net",
          "def": "A two-dimensional unfolding of a three-dimensional solid showing all faces laid flat; used to calculate surface area."
        },
        {
          "term": "Base area (B)",
          "def": "The area of the base of a prism or cylinder, used in the volume formula V = Bh."
        }
      ],
      "quickCheck": {
        "prompt": "A fish tank is shaped like a rectangular prism with dimensions 60 cm × 30 cm × 40 cm. A student converts the volume to liters by calculating 60 × 30 × 40 = 72,000, then divides by 100 to get 720 liters. Is the student's answer correct? Explain.",
        "answer": "The volume calculation (72,000 cm³) is correct, but the conversion is wrong. Since 1 liter = 1,000 cm³, the student should divide by 1,000, not 100. The correct volume is 72,000 ÷ 1,000 = 72 liters. Applying a linear conversion factor (100 cm = 1 m) directly to a volume measure is the classic unit-conversion error for 3D figures.",
        "hint": "How many cubic centimeters are in one liter? The conversion factor for volume is not the same as the linear conversion factor between centimeters and meters."
      },
      "example": "A 6th-grade teacher has students build nets of a rectangular box (3 cm × 4 cm × 5 cm) on grid paper before cutting and folding. By counting the squares on each of the six faces and totaling them, students arrive at SA = 94 cm², experiencing concretely why every face must be included and how a missed face produces an undercount, a common test error.",
      "categorize": {
        "title": "Surface Area or Volume?",
        "categories": [
          {
            "id": "sa",
            "label": "Surface Area",
            "color": "#6f3047",
            "short": "SA"
          },
          {
            "id": "vol",
            "label": "Volume",
            "color": "#3d6b3d",
            "short": "VOL"
          }
        ],
        "items": [
          {
            "text": "The amount of wrapping paper needed to cover a gift box",
            "correct": "sa",
            "explanation": "Wrapping paper covers all exterior faces of the box; that is the surface area, in square units."
          },
          {
            "text": "The amount of water a cylindrical tank can hold",
            "correct": "vol",
            "explanation": "Capacity (how much fits inside) is volume, calculated as V = Bh and measured in cubic units."
          },
          {
            "text": "The amount of paint needed to coat all sides of a wooden cube",
            "correct": "sa",
            "explanation": "Paint covers the surface; for a cube SA = 6s², measured in square units."
          },
          {
            "text": "The amount of sand that fills a rectangular sandbox",
            "correct": "vol",
            "explanation": "Filling the interior of a solid requires volume, V = lwh, measured in cubic units."
          },
          {
            "text": "The total area of the faces revealed when a prism is unfolded into a net",
            "correct": "sa",
            "explanation": "A net displays all faces; their combined area equals the surface area of the solid."
          }
        ]
      }
    },
    {
      "keyTerms": [
        {
          "term": "Unit conversion",
          "def": "The process of rewriting a measurement in different units by multiplying or dividing by a conversion factor."
        },
        {
          "term": "Dimensional analysis",
          "def": "A method of converting units by writing them as fractions and canceling matching units like common factors."
        },
        {
          "term": "Rate conversion",
          "def": "Converting a compound rate (e.g., miles per hour) by applying conversion factors to numerator and denominator separately."
        },
        {
          "term": "Metric decimal shift",
          "def": "Moving the decimal point left or right to convert between metric units, since adjacent prefixes differ by a power of ten."
        }
      ],
      "quickCheck": {
        "prompt": "A car travels at 60 miles per hour. A student converts this to feet per second by calculating 60 × 5,280 = 316,800 ft/h and then announces the answer as 316,800 ft/s. What step did the student omit, and what is the correct answer?",
        "answer": "The student correctly converted miles to feet in the numerator but forgot to convert hours to seconds in the denominator. Since 1 hour = 3,600 seconds, the student must divide: 316,800 ÷ 3,600 = 88 ft/s. Rate conversions require handling both the numerator unit and the denominator unit separately.",
        "hint": "The rate has two units: distance on top and time on bottom. Converting miles to feet handles the top. What conversion is still needed for the bottom to change hours into seconds?"
      },
      "example": "A 5th-grade teacher presents a dimensional analysis chain on the board for converting 2.5 miles to inches: 2.5 mi × (5,280 ft/1 mi) × (12 in/1 ft). Students draw arrows showing how 'mi' and 'ft' cancel like common factors in a fraction, leaving only 'in' in the result (158,400 inches), building algebraic reasoning while reinforcing the multiply-to-convert-to-smaller-units rule.",
      "categorize": {
        "title": "Multiply or Divide to Convert?",
        "categories": [
          {
            "id": "multiply",
            "label": "Multiply",
            "color": "#3d6b3d",
            "short": "×"
          },
          {
            "id": "divide",
            "label": "Divide",
            "color": "#8a5a1f",
            "short": "÷"
          }
        ],
        "items": [
          {
            "text": "Converting 4 feet to inches",
            "correct": "multiply",
            "explanation": "Feet to inches converts larger to smaller units; multiply by 12 (4 × 12 = 48 inches)."
          },
          {
            "text": "Converting 36 inches to feet",
            "correct": "divide",
            "explanation": "Inches to feet converts smaller to larger units; divide by 12 (36 ÷ 12 = 3 feet)."
          },
          {
            "text": "Converting 3 gallons to quarts",
            "correct": "multiply",
            "explanation": "Gallons to quarts converts larger to smaller; multiply by 4 (3 × 4 = 12 quarts)."
          },
          {
            "text": "Converting 5,280 feet to miles",
            "correct": "divide",
            "explanation": "Feet to miles converts smaller to larger; divide by 5,280 (5,280 ÷ 5,280 = 1 mile)."
          },
          {
            "text": "Converting 2 pounds to ounces",
            "correct": "multiply",
            "explanation": "Pounds to ounces converts larger to smaller; multiply by 16 (2 × 16 = 32 ounces)."
          },
          {
            "text": "Converting 500 centimeters to meters",
            "correct": "divide",
            "explanation": "Centimeters to meters converts smaller to larger in metric; divide by 100 (500 ÷ 100 = 5 m)."
          }
        ]
      }
    },
    {
      "keyTerms": [
        {
          "term": "Ordered pair",
          "def": "A pair of numbers (x, y) that locates a point on the coordinate plane; x names the horizontal position, y the vertical."
        },
        {
          "term": "Quadrant",
          "def": "One of four regions of the coordinate plane, numbered I–IV counterclockwise, each with a distinct sign pattern for (x, y)."
        },
        {
          "term": "Absolute value",
          "def": "A number's distance from zero on the number line, always non-negative; used to find distances when points cross zero."
        },
        {
          "term": "Coordinate distance",
          "def": "The length between two points sharing one coordinate; it equals the difference of the other coordinates, summing absolute values when those have opposite signs."
        }
      ],
      "quickCheck": {
        "prompt": "Point A is at (-2, 3) and Point B is at (4, 3). A student says the distance between A and B is 4 - (-2) = 2 units. What error did the student make, and what is the correct distance?",
        "answer": "The student subtracted incorrectly. Because the points are on opposite sides of the y-axis, the distance requires adding the absolute values: |(-2)| + |4| = 2 + 4 = 6 units. Alternatively, the correct subtraction is 4 - (-2) = 4 + 2 = 6, not 2. The student likely dropped the negative sign when subtracting.",
        "hint": "When two points have x-coordinates with opposite signs, they are on different sides of the y-axis. How do you find the total distance when you must cross zero?"
      },
      "example": "In a 5th-grade mapping activity, students plot the four corners of a park on a coordinate grid: A(-3, 1), B(4, 1), C(4, -2), D(-3, -2). They find horizontal distances by adding absolute values across the y-axis (7 units) and vertical distances across the x-axis (3 units), then calculate the perimeter (20 units) and area (21 square units) using familiar formulas, connecting coordinate work to geometry standards.",
      "categorize": {
        "title": "Which Quadrant?",
        "categories": [
          {
            "id": "q1",
            "label": "Quadrant I (+,+)",
            "color": "#3d6b3d",
            "short": "QI"
          },
          {
            "id": "q2",
            "label": "Quadrant II (−,+)",
            "color": "#2563eb",
            "short": "QII"
          },
          {
            "id": "q3",
            "label": "Quadrant III (−,−)",
            "color": "#9a2929",
            "short": "QIII"
          },
          {
            "id": "q4",
            "label": "Quadrant IV (+,−)",
            "color": "#a14a1f",
            "short": "QIV"
          }
        ],
        "items": [
          {
            "text": "(5, 3)",
            "correct": "q1",
            "explanation": "Both coordinates are positive, placing the point in Quadrant I."
          },
          {
            "text": "(-4, 7)",
            "correct": "q2",
            "explanation": "Negative x and positive y place the point in Quadrant II."
          },
          {
            "text": "(-6, -2)",
            "correct": "q3",
            "explanation": "Both coordinates are negative, placing the point in Quadrant III."
          },
          {
            "text": "(3, -5)",
            "correct": "q4",
            "explanation": "Positive x and negative y place the point in Quadrant IV."
          },
          {
            "text": "(-1, 9)",
            "correct": "q2",
            "explanation": "Negative x and positive y place the point in Quadrant II."
          },
          {
            "text": "(8, -3)",
            "correct": "q4",
            "explanation": "Positive x and negative y place the point in Quadrant IV."
          }
        ]
      }
    },
    {
      "keyTerms": [
        {
          "term": "Hypotenuse",
          "def": "The side of a right triangle opposite the right angle; it is always the longest side."
        },
        {
          "term": "Legs",
          "def": "The two sides of a right triangle that form the right angle."
        },
        {
          "term": "Pythagorean theorem",
          "def": "In a right triangle, the sum of the squares of the legs equals the square of the hypotenuse: a² + b² = c²."
        },
        {
          "term": "Pythagorean triple",
          "def": "Three whole numbers that satisfy a² + b² = c², such as 3-4-5, 5-12-13, and 8-15-17."
        }
      ],
      "quickCheck": {
        "prompt": "A right triangle has a hypotenuse of 13 and one leg of 5. A student computes the other leg as √(169 + 25) = √194. Is this correct? Explain the error if there is one.",
        "answer": "It is not correct. The unknown side is a leg, so the squares are subtracted: √(169 - 25) = √144 = 12. A leg can never be longer than the hypotenuse, and √194 is about 13.9, which is a quick way to catch the error.",
        "hint": "Which side is the longest in a right triangle? Is the missing side that one?"
      },
      "example": "A teacher asks whether a 10-foot pole can lie flat on the floor of a closet that is 6 feet by 8 feet. Students draw the floor, see that the diagonal is the hypotenuse of a right triangle with legs 6 and 8, and compute √(36 + 64) = 10, so the pole fits exactly along the diagonal.",
      "categorize": {
        "title": "Right Triangle or Not?",
        "categories": [
          {
            "id": "right",
            "label": "Right Triangle",
            "color": "#3d6b3d",
            "short": "Yes"
          },
          {
            "id": "not",
            "label": "Not a Right Triangle",
            "color": "#9a2929",
            "short": "No"
          }
        ],
        "items": [
          {
            "text": "Sides of 3, 4, and 5",
            "correct": "right",
            "explanation": "9 + 16 = 25, which is 5²."
          },
          {
            "text": "Sides of 5, 12, and 13",
            "correct": "right",
            "explanation": "25 + 144 = 169, which is 13²."
          },
          {
            "text": "Sides of 4, 5, and 6",
            "correct": "not",
            "explanation": "16 + 25 = 41, which is not 6² = 36."
          },
          {
            "text": "Sides of 8, 15, and 17",
            "correct": "right",
            "explanation": "64 + 225 = 289, which is 17²."
          },
          {
            "text": "Sides of 6, 7, and 10",
            "correct": "not",
            "explanation": "36 + 49 = 85, which is not 10² = 100."
          },
          {
            "text": "Sides of 7, 8, and 11",
            "correct": "not",
            "explanation": "49 + 64 = 113, which is not 11² = 121."
          }
        ]
      }
    },
    {
      "keyTerms": [
        {
          "term": "Rigid motion",
          "def": "A transformation that preserves lengths and angles: a translation, reflection, or rotation, or any sequence of them."
        },
        {
          "term": "Congruent",
          "def": "Having the same size and shape; one figure can be moved onto the other by rigid motions."
        },
        {
          "term": "Dilation",
          "def": "A transformation that enlarges or reduces a figure by a scale factor while keeping its angles."
        },
        {
          "term": "Scale factor",
          "def": "The ratio of a length in the image to the corresponding length in the original figure."
        }
      ],
      "quickCheck": {
        "prompt": "A rectangle that is 3 cm by 5 cm is enlarged by a scale factor of 2. A student says the area also doubles, from 15 to 30 square centimeters. Is this correct?",
        "answer": "It is not correct. The new rectangle is 6 cm by 10 cm, with an area of 60 square centimeters, which is 4 times the original. Area scales by the square of the scale factor, because both dimensions are doubled.",
        "hint": "Find the new length and the new width, then compute the new area."
      },
      "example": "Fourth graders trace a paper triangle, then slide it, flip it, and turn it, tracing each new position. The teacher asks what changed and what stayed the same, and students conclude that position and orientation changed while side lengths and angles did not, the idea behind congruence.",
      "categorize": {
        "title": "Congruent Image or Similar Only?",
        "categories": [
          {
            "id": "cong",
            "label": "Congruent",
            "color": "#3d6b3d",
            "short": "Con"
          },
          {
            "id": "sim",
            "label": "Similar Only",
            "color": "#2563eb",
            "short": "Sim"
          }
        ],
        "items": [
          {
            "text": "A triangle translated 4 units left",
            "correct": "cong",
            "explanation": "A translation is a rigid motion, so size and shape are preserved."
          },
          {
            "text": "A square dilated by a scale factor of 3",
            "correct": "sim",
            "explanation": "The sides triple, so the shape is kept but the size is not."
          },
          {
            "text": "A trapezoid reflected across the y-axis",
            "correct": "cong",
            "explanation": "A reflection is a rigid motion."
          },
          {
            "text": "A photo reduced to half its width and half its length",
            "correct": "sim",
            "explanation": "A reduction by a scale factor of 1/2 keeps the shape only."
          },
          {
            "text": "A pentagon rotated 90° about the origin",
            "correct": "cong",
            "explanation": "A rotation is a rigid motion."
          },
          {
            "text": "A rectangle enlarged by a scale factor of 1.5",
            "correct": "sim",
            "explanation": "Every side is 1.5 times as long, so the figures are similar but not congruent."
          }
        ]
      }
    }
  ],
  "Data, Statistics & Probability": [
    {
      "keyTerms": [
        {
          "term": "Mean",
          "def": "The sum of all data values divided by the count; sensitive to outliers because extreme values shift the sum."
        },
        {
          "term": "Median",
          "def": "The middle value of an ordered data set; resistant to outliers, making it a better center measure for skewed data."
        },
        {
          "term": "Probability",
          "def": "The ratio of favorable outcomes to total equally likely outcomes; P(A) = favorable ÷ total, with values from 0 to 1."
        },
        {
          "term": "Complement rule",
          "def": "P(not A) = 1 − P(A); the probability an event does not occur equals one minus the probability it does."
        }
      ],
      "quickCheck": {
        "prompt": "A bag contains 3 red marbles, 3 blue marbles, and 6 green marbles. A student says the probability of drawing green is 1/3 because there are 3 colors and green is one of them. What error did the student make? What is the correct probability?",
        "answer": "The student incorrectly treated each color category as equally likely. Probability is based on the number of individual equally likely outcomes, not the number of categories. There are 12 total marbles and 6 are green, so P(green) = 6/12 = 1/2. The number of marbles of each color determines the probability, not the number of distinct colors.",
        "hint": "Probability uses the count of favorable objects out of all objects, not the count of categories. How many total marbles are there, and how many are green?"
      },
      "example": "A 4th-grade teacher records students' weekly reading minutes: 40, 45, 50, 55, and 10. Students calculate the mean (40 min) and median (45 min), then discuss why the outlier (10 min) pulled the mean below the median. The teacher asks which measure better represents a 'typical' week, helping students reason about when median is the more meaningful statistic, a key NYS data standard.",
      "categorize": {
        "title": "Mean or Median: Which Measure Is More Appropriate?",
        "categories": [
          {
            "id": "mean",
            "label": "Mean is appropriate",
            "color": "#2563eb",
            "short": "MEAN"
          },
          {
            "id": "median",
            "label": "Median is more appropriate",
            "color": "#6f3047",
            "short": "MED"
          }
        ],
        "items": [
          {
            "text": "Finding the typical weekly allowance when one student receives $200 and four receive $5–$10",
            "correct": "median",
            "explanation": "The $200 outlier would inflate the mean; the median better represents the typical value in a skewed distribution."
          },
          {
            "text": "Calculating a student's average score on five equally weighted quizzes with no extreme scores",
            "correct": "mean",
            "explanation": "When data are roughly symmetric with no outliers, the mean accurately represents the center."
          },
          {
            "text": "Describing the middle household income in a neighborhood with a few very wealthy households",
            "correct": "median",
            "explanation": "High-income outliers pull the mean upward; the median is the standard measure for skewed income data."
          },
          {
            "text": "Finding the typical number of books read by 6 students who each read between 8 and 12 books",
            "correct": "mean",
            "explanation": "Without outliers, the mean and median are close; the mean is a straightforward and appropriate measure here."
          },
          {
            "text": "Reporting 'average' home prices in a district with a few multi-million-dollar properties",
            "correct": "median",
            "explanation": "Extreme high values inflate the mean; the median is resistant to outliers and better represents a typical home price."
          }
        ]
      }
    },
    {
      "keyTerms": [
        {
          "term": "Box plot",
          "def": "A display built from the minimum, first quartile, median, third quartile, and maximum of a data set."
        },
        {
          "term": "Interquartile range (IQR)",
          "def": "The third quartile minus the first quartile; the spread of the middle half of the data."
        },
        {
          "term": "Mean absolute deviation (MAD)",
          "def": "The average distance between each data value and the mean of the data set."
        },
        {
          "term": "Histogram",
          "def": "A display that groups numerical data into equal intervals and shows the count in each with touching bars."
        }
      ],
      "quickCheck": {
        "prompt": "Class A's quiz scores have a median of 80 and an IQR of 6. Class B's scores have a median of 80 and an IQR of 20. A student says the two classes performed the same. What is missing from that conclusion?",
        "answer": "The centers are the same, but the spreads are not. Class A's middle half of scores falls within a 6-point band, so its middle scores are tightly clustered; Class B's middle half spans 20 points, so performance varied much more. Describing a distribution takes both center and variability.",
        "hint": "The median describes the center. What does the IQR describe?"
      },
      "example": "Sixth graders measure their hand spans to the nearest centimeter and place sticky dots on a class line plot. The teacher asks where most of the data cluster, what the smallest and largest values are, and whether any value sits far from the rest, moving students from reading single values to describing the whole distribution.",
      "categorize": {
        "title": "Measure of Center or Measure of Variability?",
        "categories": [
          {
            "id": "center",
            "label": "Center",
            "color": "#2563eb",
            "short": "Ctr"
          },
          {
            "id": "spread",
            "label": "Variability",
            "color": "#a14a1f",
            "short": "Var"
          }
        ],
        "items": [
          {
            "text": "Mean",
            "correct": "center",
            "explanation": "The mean is the balance point of the data, a measure of center."
          },
          {
            "text": "Interquartile range",
            "correct": "spread",
            "explanation": "The IQR measures the spread of the middle half of the data."
          },
          {
            "text": "Median",
            "correct": "center",
            "explanation": "The median is the middle value, a measure of center."
          },
          {
            "text": "Range",
            "correct": "spread",
            "explanation": "The range measures the spread from the minimum to the maximum."
          },
          {
            "text": "Mean absolute deviation",
            "correct": "spread",
            "explanation": "The MAD measures how far values typically fall from the mean."
          },
          {
            "text": "Mode",
            "correct": "center",
            "explanation": "The mode, the most frequent value, describes a typical value."
          }
        ]
      }
    },
    {
      "keyTerms": [
        {
          "term": "Population",
          "def": "The entire group about which a question is being asked."
        },
        {
          "term": "Random sample",
          "def": "A sample in which every member of the population has an equal chance of being selected."
        },
        {
          "term": "Bias",
          "def": "A flaw in how a sample is chosen that makes some outcomes systematically more likely than they are in the population."
        },
        {
          "term": "Inference",
          "def": "A conclusion about a population that is drawn from data collected on a sample."
        }
      ],
      "quickCheck": {
        "prompt": "To learn the favorite lunch of all 500 students in a school, a student surveys 40 classmates standing in the cafeteria's pizza line. Why is this a poor sample, and how could it be improved?",
        "answer": "Students in the pizza line are more likely to prefer pizza, so the sample is biased toward one answer. A better plan is to choose 40 students at random from the whole school roster, so that every student has the same chance of being asked.",
        "hint": "Does every student in the school have the same chance of being surveyed?"
      },
      "example": "A seventh-grade class wants to estimate how many of the 300 beads in a jar are red without counting them all. Each group scoops a sample of 20, records the number of red beads, and returns the beads. The class compares the groups' estimates, notices that they vary but cluster, and discusses why mixing the jar before each scoop matters.",
      "categorize": {
        "title": "Random Sample or Biased Sample?",
        "categories": [
          {
            "id": "random",
            "label": "Random Sample",
            "color": "#3d6b3d",
            "short": "Rnd"
          },
          {
            "id": "biased",
            "label": "Biased Sample",
            "color": "#9a2929",
            "short": "Bias"
          }
        ],
        "items": [
          {
            "text": "Names drawn from a hat that holds every student's name",
            "correct": "random",
            "explanation": "Every student has the same chance of being drawn."
          },
          {
            "text": "The first 30 people to enter the library",
            "correct": "biased",
            "explanation": "Early arrivers may differ from everyone else; this is a convenience sample."
          },
          {
            "text": "Students chosen by a random number generator from the school roster",
            "correct": "random",
            "explanation": "Each student on the roster is equally likely to be chosen."
          },
          {
            "text": "Volunteers who respond to an online poll",
            "correct": "biased",
            "explanation": "People who choose to respond often hold stronger opinions than those who do not."
          },
          {
            "text": "Members of the basketball team asked about funding for school sports",
            "correct": "biased",
            "explanation": "Team members have a stake in the answer and do not represent the school."
          },
          {
            "text": "Five students picked at random from each homeroom, where all homerooms are the same size",
            "correct": "random",
            "explanation": "With homerooms of equal size, every student has the same chance of being chosen."
          }
        ]
      }
    },
    {
      "keyTerms": [
        {
          "term": "Sample space",
          "def": "The set of all possible outcomes of a chance process."
        },
        {
          "term": "Independent events",
          "def": "Events for which the outcome of one does not change the probability of the other."
        },
        {
          "term": "Dependent events",
          "def": "Events for which the outcome of the first changes the probability of the second, as in drawing without replacement."
        },
        {
          "term": "Experimental probability",
          "def": "The fraction of trials in which an outcome occurred; it tends toward the theoretical probability over many trials."
        }
      ],
      "quickCheck": {
        "prompt": "A fair coin lands heads five times in a row. A student says tails is now \"more likely\" on the next flip. Is the student correct?",
        "answer": "No. Coin flips are independent, so the probability of tails on the next flip is still 1/2. The belief that an outcome is due after a streak is the gambler's fallacy; over many flips the proportion of tails approaches 1/2 because the early streak is swamped by later flips, not because later flips make up for it.",
        "hint": "Does the coin have any way of being affected by its earlier flips?"
      },
      "example": "A teacher asks students to list every outcome of spinning a spinner with equal red and blue halves twice. Many students first say there are three outcomes: two reds, two blues, and one of each. A tree diagram shows four equally likely outcomes, because red-blue and blue-red are different, so \"one of each\" has a probability of 2/4.",
      "categorize": {
        "title": "Independent or Dependent?",
        "categories": [
          {
            "id": "ind",
            "label": "Independent",
            "color": "#2563eb",
            "short": "Ind"
          },
          {
            "id": "dep",
            "label": "Dependent",
            "color": "#6f3047",
            "short": "Dep"
          }
        ],
        "items": [
          {
            "text": "Flipping a coin and rolling a number cube",
            "correct": "ind",
            "explanation": "The coin has no effect on the number cube."
          },
          {
            "text": "Drawing two cards from a deck without replacing the first",
            "correct": "dep",
            "explanation": "The first card is gone, which changes what can be drawn second."
          },
          {
            "text": "Spinning a spinner twice",
            "correct": "ind",
            "explanation": "The second spin is not affected by the first."
          },
          {
            "text": "Choosing two students from a class to be line leader and door holder",
            "correct": "dep",
            "explanation": "The first student chosen cannot be chosen again."
          },
          {
            "text": "Drawing a marble, putting it back, and drawing again",
            "correct": "ind",
            "explanation": "Replacing the marble restores the bag, so the second draw is unaffected."
          },
          {
            "text": "Picking two socks from a drawer, one after the other, and keeping both",
            "correct": "dep",
            "explanation": "The first sock is not returned, so the second pick comes from a different set."
          }
        ]
      }
    },
    {
      "keyTerms": [
        {
          "term": "Scatter plot",
          "def": "A graph of paired numerical data in which each point represents one individual."
        },
        {
          "term": "Line of fit",
          "def": "A line drawn through a roughly linear scatter plot to summarize the pattern and support predictions."
        },
        {
          "term": "Outlier",
          "def": "A data point that lies far from the overall pattern of the rest of the data."
        },
        {
          "term": "Two-way table",
          "def": "A table of counts for two categorical variables, with one variable in the rows and the other in the columns."
        }
      ],
      "quickCheck": {
        "prompt": "A scatter plot shows that students who spend more hours on a phone each day tend to have lower quiz scores. A student concludes that phone use causes low scores. What should the teacher point out?",
        "answer": "The plot shows a negative association, not a cause. Other explanations are possible: students who are less engaged in school may both use phones more and study less, or a third factor such as sleep may affect both. Establishing cause would take a randomized controlled experiment.",
        "hint": "What else could explain why the two variables move together?"
      },
      "example": "Eighth graders record each classmate's arm span and height, plot the pairs, and stretch a piece of uncooked spaghetti across the plot as a line of fit. They use the line to predict the height of a student with a 160 cm arm span and discuss why it would be risky to use it for a toddler, far outside the data.",
      "categorize": {
        "title": "Positive, Negative, or No Association?",
        "categories": [
          {
            "id": "pos",
            "label": "Positive",
            "color": "#3d6b3d",
            "short": "Pos"
          },
          {
            "id": "neg",
            "label": "Negative",
            "color": "#9a2929",
            "short": "Neg"
          },
          {
            "id": "none",
            "label": "No Association",
            "color": "#2563eb",
            "short": "None"
          }
        ],
        "items": [
          {
            "text": "Hours studied and test score",
            "correct": "pos",
            "explanation": "Both tend to increase together."
          },
          {
            "text": "Outdoor temperature and heating bill",
            "correct": "neg",
            "explanation": "As the temperature rises, heating costs tend to fall."
          },
          {
            "text": "Shoe size and number of siblings",
            "correct": "none",
            "explanation": "Neither variable tells anything about the other."
          },
          {
            "text": "Height and arm span",
            "correct": "pos",
            "explanation": "Taller people tend to have longer arm spans."
          },
          {
            "text": "Miles driven since filling up and gas left in the tank",
            "correct": "neg",
            "explanation": "The more miles driven, the less gas remains."
          },
          {
            "text": "Last digit of a phone number and age",
            "correct": "none",
            "explanation": "There is no pattern connecting the two."
          }
        ]
      }
    }
  ],
  "Teaching Mathematics": [
    {
      "keyTerms": [
        {
          "term": "Concrete stage",
          "def": "Students manipulate physical objects (manipulatives) to explore and build understanding of a mathematical concept."
        },
        {
          "term": "Representational stage",
          "def": "Students use drawings or diagrams that mirror physical objects, bridging concrete experience to symbolic notation."
        },
        {
          "term": "Abstract stage",
          "def": "Students work with mathematical symbols and equations alone, without physical or pictorial supports."
        },
        {
          "term": "Readiness cue",
          "def": "Accuracy plus explanation at the current stage, not elapsed time, signals a class is ready to advance in CRA."
        }
      ],
      "quickCheck": {
        "prompt": "A 4th-grade class is using fraction bars to compare fractions and can consistently find correct answers. Their teacher is deciding whether to move to drawing area models. What should the teacher check before advancing to the representational stage?",
        "answer": "The teacher should confirm that students not only get correct answers (accuracy) but can also explain what the fraction bars represent and why the comparisons work. In CRA, the cue to advance is accuracy plus explanation, not time spent at the current stage. If students can do both, moving to area-model drawings is appropriate.",
        "hint": "Think about what two things CRA requires before moving forward; it is not just about getting right answers."
      },
      "example": "A 3rd-grade teacher has students use linking cubes to build and break apart two-digit numbers (concrete), then draw grouped sketches of tens and ones on whiteboards (representational), and finally record the addition with written equations (abstract). The teacher advances to drawings only after students can both solve accurately and explain what the cubes represent.",
      "categorize": {
        "title": "CRA Stage Identification",
        "categories": [
          {
            "id": "concrete",
            "label": "Concrete",
            "color": "#a14a1f",
            "short": "Con"
          },
          {
            "id": "representational",
            "label": "Representational",
            "color": "#3d6b3d",
            "short": "Rep"
          },
          {
            "id": "abstract",
            "label": "Abstract",
            "color": "#2563eb",
            "short": "Abs"
          }
        ],
        "items": [
          {
            "text": "Students use base-ten blocks to model regrouping in subtraction.",
            "correct": "concrete",
            "explanation": "Physical manipulation of base-ten blocks is the concrete stage of CRA."
          },
          {
            "text": "Students draw arrays of dots to represent multiplication facts.",
            "correct": "representational",
            "explanation": "Drawn diagrams that mirror physical groupings are the representational (pictorial) stage."
          },
          {
            "text": "Students write 347 - 198 = 149 and solve with a standard algorithm.",
            "correct": "abstract",
            "explanation": "Working with numerals and symbols alone, with no physical or pictorial support, is the abstract stage."
          },
          {
            "text": "Students use two-color counters to model adding positive and negative integers.",
            "correct": "concrete",
            "explanation": "Manipulating physical counters is the concrete stage, appropriate for introducing integer operations."
          },
          {
            "text": "Students sketch a number line and mark fractions to compare their sizes.",
            "correct": "representational",
            "explanation": "A drawn number line is a diagram that represents magnitude, which is the representational stage."
          },
          {
            "text": "Students solve 3/4 + 1/4 = 4/4 = 1 using only written fraction notation.",
            "correct": "abstract",
            "explanation": "Operating entirely with fraction symbols and no physical or pictorial support is the abstract stage."
          }
        ]
      }
    },
    {
      "keyTerms": [
        {
          "term": "Base-ten blocks",
          "def": "Physical manipulatives (units, rods, flats, cubes) used to model place value, regrouping, and decimal concepts."
        },
        {
          "term": "Fraction bar",
          "def": "A manipulative strip divided into equal parts used to model fraction equivalence and fraction operations."
        },
        {
          "term": "Number line",
          "def": "A linear representation used to show magnitude, ordering, and fractions-as-numbers, including integers."
        },
        {
          "term": "Explicit linking",
          "def": "Instruction that directly connects actions on a manipulative to written notation so students can transfer learning to symbols."
        }
      ],
      "quickCheck": {
        "prompt": "A 6th-grade teacher gives students two-color counters to model -3 + 5, but after several lessons students still cannot write the corresponding equations without the counters in front of them. What is the most likely instructional gap?",
        "answer": "The teacher has not explicitly linked the action on the counters to the written symbolic notation. Manipulatives function as bridges, so students need the teacher to directly connect each physical action (flipping a counter, making a zero pair) to the corresponding symbol in the equation. Without that explicit connection, transfer to symbolic work fails even when students can solve with the tool.",
        "hint": "The concept states that manipulatives are bridges, not ends in themselves. What step has to happen alongside using the tool?"
      },
      "example": "During a 5th-grade lesson on multi-digit subtraction, a teacher has students model 312 - 145 with base-ten blocks. As a student trades one hundreds flat for ten tens rods to have enough to subtract, the teacher points to the written algorithm and says, 'Crossing out the 3 hundreds to make 2 hundreds and 10 tens is exactly the trade you just made with the blocks; the regrouping mark and the trade mean the same thing.'",
      "categorize": {
        "title": "Match the Tool to the Mathematical Structure",
        "categories": [
          {
            "id": "base_ten",
            "label": "Base-Ten Blocks",
            "color": "#a14a1f",
            "short": "B10"
          },
          {
            "id": "fraction_bar",
            "label": "Fraction Bars / Area Models",
            "color": "#3d6b3d",
            "short": "Fra"
          },
          {
            "id": "number_line",
            "label": "Number Line",
            "color": "#2563eb",
            "short": "NL"
          },
          {
            "id": "counters",
            "label": "Two-Color Counters",
            "color": "#6f3047",
            "short": "Ctr"
          }
        ],
        "items": [
          {
            "text": "Modeling why 1/2 and 2/4 cover the same area of a whole.",
            "correct": "fraction_bar",
            "explanation": "Fraction bars and area models directly show equivalent fractions by partitioning a whole into equal parts."
          },
          {
            "text": "Building 352 and trading 10 tens rods for one hundreds flat.",
            "correct": "base_ten",
            "explanation": "Base-ten blocks model place value and regrouping, making trades between adjacent positions visible."
          },
          {
            "text": "Showing that -4 + 6 = 2 by pairing positive and negative chips.",
            "correct": "counters",
            "explanation": "Two-color counters model signed-number operations by creating and canceling zero pairs."
          },
          {
            "text": "Locating 3/5 between 0 and 1 to show its magnitude.",
            "correct": "number_line",
            "explanation": "The number line represents fractions as points with magnitude, supporting fraction-as-number understanding."
          },
          {
            "text": "Modeling 2.4 with flats and rods to show 2 ones and 4 tenths.",
            "correct": "base_ten",
            "explanation": "Base-ten blocks model decimal place value when a flat is defined as one whole and a rod as one tenth."
          },
          {
            "text": "Comparing -3 and -7 by marking both on a scale from -10 to 0.",
            "correct": "number_line",
            "explanation": "The number line models integer magnitude and ordering, making -3 greater than -7 visually clear."
          }
        ]
      }
    },
    {
      "keyTerms": [
        {
          "term": "Systematic error",
          "def": "A consistent, patterned mistake that reveals an underlying misconception rather than random carelessness."
        },
        {
          "term": "Overgeneralization",
          "def": "Incorrectly applying a rule from one number domain (e.g., whole numbers) to another where it does not hold."
        },
        {
          "term": "Buggy algorithm",
          "def": "A flawed procedural routine applied consistently, such as always subtracting the smaller digit regardless of position."
        },
        {
          "term": "Confronting with a model",
          "def": "Using a visual or physical representation to make a contradiction visible so the student cannot maintain the misconception."
        }
      ],
      "quickCheck": {
        "prompt": "On a unit assessment, a 5th-grade student answers 1/3 + 1/5 = 2/8. Three other students made the identical error. What does this pattern signal, and what is the most effective instructional response?",
        "answer": "The identical error across multiple students signals a systematic misconception, specifically whole-number thinking applied to fractions (adding numerators and denominators separately). It is not carelessness. The most effective response is to confront the misconception with a model, such as fraction bars or area models, that makes the contradiction visible: combining two positive amounts must produce a result larger than either part, yet 2/8 is smaller than 1/3 alone, which the model makes impossible to ignore.",
        "hint": "A pattern of the same error across students points to a misconception, not a slip, and the concept tells you what to do instead of restating the rule."
      },
      "example": "A 4th-grade student consistently writes 0.25 > 0.7 because '25 is bigger than 7.' Rather than repeating the decimal rule, the teacher places 0.25 and 0.7 on a number line and shades tenths and hundredths grids so the student sees that 0.7 fills more of the whole, making the contradiction between the student's reasoning and the evidence impossible to ignore.",
      "categorize": {
        "title": "Classify the Error Type",
        "categories": [
          {
            "id": "overgeneralization",
            "label": "Overgeneralization from Whole Numbers",
            "color": "#9a2929",
            "short": "OvG"
          },
          {
            "id": "buggy_algorithm",
            "label": "Buggy Algorithm",
            "color": "#2563eb",
            "short": "Bug"
          }
        ],
        "items": [
          {
            "text": "A student solves 72 - 38 as 46, always subtracting the smaller digit from the larger in each column.",
            "correct": "buggy_algorithm",
            "explanation": "This is a systematically flawed procedure, a buggy algorithm, not a misunderstanding about number domains."
          },
          {
            "text": "A student says 0.45 > 0.9 because 45 is greater than 9.",
            "correct": "overgeneralization",
            "explanation": "The student applies whole-number magnitude reasoning to decimals, a classic overgeneralization."
          },
          {
            "text": "A student computes 2/5 + 1/3 = 3/8 by adding numerators and denominators.",
            "correct": "overgeneralization",
            "explanation": "Treating fraction addition like whole-number addition is whole-number thinking overgeneralized to a new domain."
          },
          {
            "text": "A student says 4 x 0.5 must be greater than 4 because 'multiplication makes bigger.'",
            "correct": "overgeneralization",
            "explanation": "This belief is true for whole numbers but fails for fractions and decimals, a textbook overgeneralization."
          },
          {
            "text": "A student adds multi-digit numbers by always starting in the leftmost column and failing to regroup correctly.",
            "correct": "buggy_algorithm",
            "explanation": "A consistently applied but incorrect procedural sequence describes a buggy algorithm."
          }
        ]
      }
    },
    {
      "keyTerms": [
        {
          "term": "Schema-based instruction",
          "def": "Teaching students to identify a problem's underlying structure (compare, combine, equal groups) and diagram it before computing."
        },
        {
          "term": "Problem schema",
          "def": "The underlying structural category of a problem (e.g., compare, combine, equal groups) that determines the representation and operation."
        },
        {
          "term": "Keyword strategy",
          "def": "A cautioned-against approach that picks operations from surface words (e.g., 'altogether means add'), which routinely misleads."
        },
        {
          "term": "Polya's problem-solving phases",
          "def": "A four-phase framework: understand the problem, devise a plan, carry out the plan, and look back to check reasonableness."
        }
      ],
      "quickCheck": {
        "prompt": "A 4th-grade student reads: 'Maria has 24 stickers. She has 6 fewer stickers than James. How many stickers does James have?' The student sees 'fewer' and subtracts 24 - 6 = 18. What instructional approach would best prevent this error, and why?",
        "answer": "Schema-based instruction would best prevent this error. The student used a keyword strategy ('fewer' means subtract) that misled them about the situation's structure. In schema-based instruction, students identify this as a compare schema and draw a comparison diagram labeling the smaller and larger quantities before computing. The diagram makes clear that 'fewer' describes the relationship but that James has more, so addition is needed: 24 + 6 = 30. The IES practice guide supports schema-based instruction precisely because keywords routinely mislead.",
        "hint": "The concept explicitly cautions against one common approach. What does it recommend instead, and what does the student do before picking an operation?"
      },
      "example": "A 3rd-grade teacher presents a word problem about equal groups and asks students to first identify the schema, 'Is this a compare, combine, or equal-groups situation?', and sketch a diagram showing the structure before writing any numbers. Only after drawing and labeling the diagram do students compute, so their work is grounded in the problem's meaning rather than triggered by a keyword."
    },
    {
      "keyTerms": [
        {
          "term": "Conceptual understanding",
          "def": "Knowing why a procedure works and how mathematical ideas connect, enabling flexible, transferable problem solving."
        },
        {
          "term": "Procedural fluency",
          "def": "Accurate, efficient, and flexible execution of procedures, most durable when built on conceptual understanding."
        },
        {
          "term": "Partial quotients",
          "def": "A division strategy that decomposes the dividend by place value, connecting the procedure to place-value meaning."
        },
        {
          "term": "Timed drill",
          "def": "Fluency practice appropriate only after efficient strategies are established; premature use can entrench inefficient methods."
        }
      ],
      "quickCheck": {
        "prompt": "A 3rd-grade class can recite multiplication facts rapidly but struggles to apply them in novel situations or explain why 4 x 6 equals the same as 6 x 4. Their teacher plans to use more timed-fact drills to strengthen their multiplication. Evaluate this plan.",
        "answer": "The plan is misaligned with the students' actual need. Their difficulty applying facts and explaining the commutative property indicates a gap in conceptual understanding, not a fluency deficit. As the National Research Council and NCTM describe, procedures without meaning are brittle and do not transfer. More timed drill repeats the same procedure without building meaning. The teacher should instead connect the facts to array or area models that make commutativity visible, building the conceptual foundation that makes fluency durable and flexible.",
        "hint": "The concept distinguishes two interwoven kinds of mathematical knowledge. The students show a gap in one of them, and more of the other will not fix it."
      },
      "example": "A 5th-grade student can execute long division accurately but estimates 248 / 4 as roughly 6, showing no sense of magnitude. The teacher connects the algorithm to partial-quotients division using a place-value chart, helping the student see that 200 / 4 = 50 and 48 / 4 = 12, so the quotient should be about 62, building the conceptual understanding the procedure had been missing."
    },
    {
      "keyTerms": [
        {
          "term": "Standards for Mathematical Practice",
          "def": "Eight process standards (e.g., sense-making, constructing arguments, modeling) describing how students should engage with mathematics."
        },
        {
          "term": "Productive struggle",
          "def": "Sustained, effortful engagement with a challenging task that builds understanding, distinct from unproductive confusion requiring rescue."
        },
        {
          "term": "Talk moves",
          "def": "Structured discourse strategies (revoicing, pressing for reasoning, wait time, agree/disagree) that deepen mathematical thinking during discussion."
        },
        {
          "term": "Addition strategy progression",
          "def": "Documented sequence from counting all, to counting on from the larger addend, to derived facts, to fluency."
        }
      ],
      "quickCheck": {
        "prompt": "A 1st-grade teacher observes that most students can count on from the larger addend to solve addition facts but consistently resort to counting all when problems are embedded in story contexts. What should the teacher do next, and what informs that decision?",
        "answer": "The teacher should use this error pattern as formative data to choose the next instructional move. The progression from counting all to counting on is documented, and these students have the strategy but are not yet applying it flexibly across contexts. The next step should target strategy transfer through story-problem tasks that prompt students to identify the larger addend and start there, rather than moving on to derived facts before the current strategy is stable across contexts. Talk moves such as revoicing and pressing for reasoning can make the counting-on strategy explicit during discussion.",
        "hint": "The concept treats error patterns as formative data and describes a specific addition-strategy sequence. Where do these students sit in that sequence, and what comes next?"
      },
      "example": "During a 2nd-grade addition lesson, the teacher poses 8 + 5 and notices that three students are counting all from 1 rather than counting on from 8. Instead of moving on, the teacher uses this error pattern as formative data, targets the 'counting on from the larger addend' strategy with those students through a number-line task, and uses a revoicing talk move ('So you are saying you started at 8; can everyone try that?') to make the more advanced strategy visible to the whole class.",
      "categorize": {
        "title": "Talk Move or Task Design Feature?",
        "categories": [
          {
            "id": "talk_move",
            "label": "Talk Move",
            "color": "#3d6b3d",
            "short": "Talk"
          },
          {
            "id": "task_design",
            "label": "High-Cognitive-Demand Task Feature",
            "color": "#8a5a1f",
            "short": "Task"
          }
        ],
        "items": [
          {
            "text": "The teacher repeats a student's strategy aloud and asks if the class agrees or disagrees.",
            "correct": "talk_move",
            "explanation": "Revoicing and asking for agreement or disagreement are explicit talk moves described in the concept."
          },
          {
            "text": "A problem requires students to decide which operation to use before calculating.",
            "correct": "task_design",
            "explanation": "Requiring students to reason about structure rather than execute a prescribed procedure is a high-cognitive-demand feature."
          },
          {
            "text": "The teacher pauses about 10 seconds after posing a question before calling on anyone.",
            "correct": "talk_move",
            "explanation": "Wait time is a talk move that gives students time to think before responding, supporting deeper engagement."
          },
          {
            "text": "A task has multiple solution paths so students must construct and compare arguments.",
            "correct": "task_design",
            "explanation": "Multiple solution paths and argument construction are features of high-cognitive-demand tasks."
          },
          {
            "text": "The teacher asks a student, 'Can you say more about why you started with the larger number?'",
            "correct": "talk_move",
            "explanation": "Pressing a student to explain their reasoning is a talk move that makes thinking public and discussable."
          },
          {
            "text": "The problem is set in a novel context so students cannot recognize it as a familiar drill exercise.",
            "correct": "task_design",
            "explanation": "Novel contexts that require sense-making rather than pattern-matching are a high-cognitive-demand design feature."
          }
        ]
      }
    }
  ]
};
