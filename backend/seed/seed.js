require('dotenv').config();

const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('../models/User');
const Profile = require('../models/Profile');
const StyleTag = require('../models/StyleTag');
const Photoshoot = require('../models/Photoshoot');
const Application = require('../models/Application');
const Showcase = require('../models/Showcase');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/photocollab';

async function seed() {
  await mongoose.connect(MONGO_URI);

  await User.deleteMany();
  await Profile.deleteMany();
  await StyleTag.deleteMany();
  await Photoshoot.deleteMany();
  await Application.deleteMany();
  await Showcase.deleteMany();

  const password = await bcrypt.hash('password123', 10);

  const users = await User.insertMany([
    { username: 'maya_frames', email: 'maya@example.com', password, role: 'photographer' },
    { username: 'leo_model', email: 'leo@example.com', password, role: 'model' },
    { username: 'sofia_both', email: 'sofia@example.com', password, role: 'both' }
  ]);

  const profiles = await Profile.insertMany([
    {
      userId: users[0]._id,
      displayName: 'Maya Chen',
      bio: 'Portrait photographer who likes soft natural light and story based shoots.',
      city: 'Los Angeles',
      profileType: 'photographer',
      avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=500&auto=format&fit=crop',
      experienceLevel: 'Intermediate',
      portfolioLinks: ['https://example.com/maya-portfolio'],
      socialLinks: ['https://instagram.com/maya_frames']
    },
    {
      userId: users[1]._id,
      displayName: 'Leo Rivera',
      bio: 'Model open to fashion, street, and editorial concepts.',
      city: 'New York',
      profileType: 'model',
      avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=500&auto=format&fit=crop',
      experienceLevel: 'Beginner',
      portfolioLinks: ['https://example.com/leo'],
      socialLinks: ['https://instagram.com/leo_model']
    },
    {
      userId: users[2]._id,
      displayName: 'Sofia Grant',
      bio: 'Creative partner who enjoys both modeling and planning simple portrait concepts.',
      city: 'Chicago',
      profileType: 'both',
      avatarUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=500&auto=format&fit=crop',
      experienceLevel: 'Advanced',
      portfolioLinks: ['https://example.com/sofia-style'],
      socialLinks: ['https://instagram.com/sofia_style']
    }
  ]);

  const tags = await StyleTag.insertMany([
    { name: 'Editorial', description: 'Magazine inspired posing and styling' },
    { name: 'Streetwear', description: 'Urban outfits and real city locations' },
    { name: 'Studio', description: 'Controlled lighting in an indoor studio' },
    { name: 'Natural Light', description: 'Soft daylight and outdoor settings' },
    { name: 'Vintage', description: 'Retro styling, tones, and props' },
    { name: 'Beauty', description: 'Close portraits, makeup, and skin detail' },
    { name: 'Lifestyle', description: 'Natural scenes and relaxed posing' },
    { name: 'Black and White', description: 'Monochrome mood and contrast' }
  ]);

  const photoshoots = await Photoshoot.insertMany([
    {
      title: 'Golden Hour Rooftop Portraits',
      description: 'Warm city portraits with simple outfits and strong sunset light.',
      creatorProfileId: profiles[0]._id,
      date: new Date('2026-06-14'),
      status: 'Open',
      lookingFor: 'model',
      moodDescription: 'Warm, cinematic, relaxed',
      location: {
        city: 'Los Angeles',
        areaHint: 'Arts District',
        locationType: 'Rooftop',
        publicDescription: 'Rooftop with skyline background',
        privateAddress: 'Shared after acceptance',
        visibility: 'Public'
      },
      styleTagIds: [tags[0]._id, tags[3]._id],
      imageUrl: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=1200&auto=format&fit=crop'
    },
    {
      title: 'Rainy Streetwear Walk',
      description: 'Moody streetwear photos using reflections, umbrellas, and neon signs.',
      creatorProfileId: profiles[1]._id,
      date: new Date('2026-06-20'),
      status: 'Open',
      lookingFor: 'photographer',
      moodDescription: 'Urban, reflective, bold',
      location: {
        city: 'New York',
        areaHint: 'Lower East Side',
        locationType: 'Street',
        publicDescription: 'Side streets near cafes and signs',
        privateAddress: 'Meetup point sent later',
        visibility: 'Public'
      },
      styleTagIds: [tags[1]._id, tags[6]._id],
      imageUrl: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=1200&auto=format&fit=crop'
    },
    {
      title: 'Clean Studio Beauty Test',
      description: 'Simple makeup looks with clean background and close portrait framing.',
      creatorProfileId: profiles[2]._id,
      date: new Date('2026-07-02'),
      status: 'Planning',
      lookingFor: 'model',
      moodDescription: 'Minimal, clean, polished',
      location: {
        city: 'Chicago',
        areaHint: 'West Loop',
        locationType: 'Studio',
        publicDescription: 'Small rented studio',
        privateAddress: 'Studio address after team is confirmed',
        visibility: 'Private'
      },
      styleTagIds: [tags[2]._id, tags[5]._id],
      imageUrl: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=1200&auto=format&fit=crop'
    },
    {
      title: 'Vintage Diner Story',
      description: 'Retro diner shoot with classic wardrobe, strong colors, and story poses.',
      creatorProfileId: profiles[0]._id,
      date: new Date('2026-07-10'),
      status: 'Open',
      lookingFor: 'model',
      moodDescription: 'Playful, retro, colorful',
      location: {
        city: 'Los Angeles',
        areaHint: 'Echo Park',
        locationType: 'Cafe',
        publicDescription: 'Vintage inspired diner location',
        privateAddress: 'Shared with accepted team',
        visibility: 'Public'
      },
      styleTagIds: [tags[4]._id, tags[0]._id],
      imageUrl: 'https://images.unsplash.com/photo-1512316609839-ce289d3eba0a?w=1200&auto=format&fit=crop'
    }
  ]);

  await Application.insertMany([
    {
      photoshootId: photoshoots[0]._id,
      applicantProfileId: profiles[1]._id,
      message: 'I like the rooftop idea and can bring two simple outfits.',
      requestedRole: 'model',
      status: 'Pending'
    },
    {
      photoshootId: photoshoots[1]._id,
      applicantProfileId: profiles[0]._id,
      message: 'I can shoot this with a small flash and fast lens.',
      requestedRole: 'photographer',
      status: 'Accepted'
    },
    {
      photoshootId: photoshoots[3]._id,
      applicantProfileId: profiles[2]._id,
      message: 'I can prepare a small vintage wardrobe board.',
      requestedRole: 'model',
      status: 'Pending'
    }
  ]);

  await Showcase.insertMany([
    {
      photoshootId: photoshoots[0]._id,
      title: 'Rooftop Warm Light',
      description: 'Final selects from a golden hour rooftop collaboration.',
      coverImageUrl: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=1200&auto=format&fit=crop',
      imageUrls: [
        'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=1200&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=1200&auto=format&fit=crop'
      ],
      credits: 'Photo: Maya Chen, Model: Leo Rivera',
      isPublic: true
    },
    {
      photoshootId: photoshoots[2]._id,
      title: 'Simple Beauty Notes',
      description: 'A small studio beauty test with clean makeup and close crops.',
      coverImageUrl: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=1200&auto=format&fit=crop',
      imageUrls: [
        'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=1200&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=1200&auto=format&fit=crop'
      ],
      credits: 'Creative direction: Sofia Grant',
      isPublic: true
    }
  ]);

  console.log('PhotoCollab seed data created');
  await mongoose.disconnect();
}

seed().catch((error) => {
  console.error(error);
  mongoose.disconnect();
});
