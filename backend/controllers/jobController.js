const axios = require("axios");

const getJobs = async (req, res) => {
  try {
    const {
      field = "",
      preferredLocation = "",
      jobMode = "",
      level = "",
    } = req.body;

    const query = [
      field,
      jobMode,
      level,
      preferredLocation,
    ]
      .filter(Boolean)
      .join(" ");

    const response = await axios.get(
      "https://jsearch.p.rapidapi.com/search",
      {
        params: {
          query,
          page: "1",
          num_pages: "1",
        },
        headers: {
          "X-RapidAPI-Key": process.env.RAPIDAPI_KEY,
          "X-RapidAPI-Host": "jsearch.p.rapidapi.com",
        },
      }
    );

    const jobs = (response.data.data || []).map((job) => ({
      title: job.job_title,
      company: job.employer_name,
      location: job.job_city
        ? `${job.job_city}, ${job.job_country}`
        : job.job_country,
      applyLink:
        job.job_apply_link ||
        job.job_google_link ||
        "#",
      logo: job.employer_logo || "",
      type: job.job_employment_type || "Job",
      level: level || "All",
    }));

    return res.json({
      success: true,
      jobs,
    });
  } catch (error) {
    console.error(error.response?.data || error.message);

    return res.status(500).json({
      success: false,
      jobs: [],
      message: error.message,
    });
  }
};

module.exports = { getJobs };