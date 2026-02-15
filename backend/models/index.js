// ============================================
// MODELS INDEX - Export all models
// ============================================
// This makes importing models easier
// Instead of: require('./models/User')
// We can do: require('./models').User

const User = require('./User');
const Message = require('./Message');

module.exports = {
  User,
  Message
};
