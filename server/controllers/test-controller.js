// const Test = require("../models/test-model");

// const getTests = async (req, res) => {
//     try {
//         const response = await Test.find();
//         if (response.length === 0) {
//             return res.status(200).json({ msg: "No tests are found" });
//         }
//         res.status(200).json(response); // Send data if tests are found
//     } catch (error) {
//         console.error(`Error fetching tests: ${error}`);
//         res.status(500).json({ msg: "Server error while fetching tests" });
//     }
// };

// module.exports = getTests;

const Test = require("../models/test-model");

const getTests = async (req, res) => {
  try {
    const response = await Test.find();
    if (response.length === 0) {
      return res.status(200).json({ msg: "No tests found" });
    }
    res.status(200).json(response);
  } catch (error) {
    console.error(`Error fetching tests: ${error}`);
    res.status(500).json({ msg: "Server error while fetching tests" });
  }
};

module.exports = getTests;
