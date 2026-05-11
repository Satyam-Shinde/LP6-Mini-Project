const axios = require("axios");

exports.predictChurn = async (req, res) => {

  try {

    const response = await axios.post(
      `${process.env.ML_API}/predict`,
      req.body
    );

    res.json(response.data);

  } catch (error) {

    console.error(error.message);

    res.status(500).json({
      message: "Prediction failed"
    });
  }
};
