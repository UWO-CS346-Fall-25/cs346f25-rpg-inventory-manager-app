/**
 * Index Controller
 *
 * Controllers handle the business logic for routes.
 * They process requests, interact with models, and send responses.
 *
 * Best practices:
 * - Keep controllers focused on request/response handling
 * - Move complex business logic to separate service files
 * - Use models to interact with the database
 * - Handle errors appropriately
 */

// Import models if needed
// const SomeModel = require('../models/SomeModel');

/**
 * GET /
 * Display the home page
 */
exports.getHome = async (req, res, next) => {
  try {
    // Fetch any data needed for the home page
    // const data = await SomeModel.findAll();

    res.render('index', {
      title: 'Home',
      // data: data,
      csrfToken: req.csrfToken(),
    });
  } catch (error) {
    next(error);
  }
};

// Add more controller methods as needed
/**
 * GET /characters
 * Display the characters page
 */
exports.getCharacters = async (req, res, next) => {
  try {
    res.render('characters', {
      title: 'Characters',
      csrfToken: req.csrfToken(),
    });
  } catch (error) {
    next(error);
  }
};

/**
 * GET /items
 * Display the items page
 */
exports.getItems = async (req, res, next) => {
  try {
    res.render('items', {
      title: 'Items',
      csrfToken: req.csrfToken(),
    });
  } catch (error) {
    next(error);
  }
};