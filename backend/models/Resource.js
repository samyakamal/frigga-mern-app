const mongoose = require('mongoose');

const resourceSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Name is required'],
    trim: true
  },
  url: {
    type: String,
    required: [true, 'URL is required'],
    trim: true,
    validate: {
      validator: function(v) {
        return /^https?:\/\/(www\.)?[-a-zA-Z0-9@:%._\+~#=]{1,256}\.[a-zA-Z0-9()]{1,6}\b([-a-zA-Z0-9()@:%_\+.~#?&//=]*)$/.test(v);
      },
      message: props => `${props.value} is not a valid URL`
    }
  },
  environment: {
    type: String,
    required: [true, 'Environment is required'],
    enum: {
      values: ['Production', 'Staging', 'Development', 'QA'],
      message: '{VALUE} is not a valid environment'
    }
  },
  region: {
    type: String,
    required: [true, 'Region is required'],
    trim: true
  },
  owner: {
    type: String,
    required: [true, 'Owner is required'],
    trim: true
  },
  status: {
    type: String,
    enum: {
      values: ['Healthy', 'Degraded', 'Down'],
      message: '{VALUE} is not a valid status'
    },
    default: 'Healthy'
  },
  notes: {
    type: String,
    trim: true
  },
  lastChecked: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Resource', resourceSchema);