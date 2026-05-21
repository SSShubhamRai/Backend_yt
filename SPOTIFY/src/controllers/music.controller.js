const jwt = require("jsonwebtoken");
const musicModel = require("../models/music.model");
const { uploadFile } = require("../Services/storage.service");
const albumModel = require("../models/album.model");

async function createMusic(req, res) {
  const { title } = req.body;
  const file = req.file;
  const result = await uploadFile(file.buffer.toString("base64"));

  const music = await musicModel.create({
    uri: result.url,
    title,
    artist: req.user.id,
  });

  res.status(201).json({
    message: "Music created successfully",
    music: {
      id: music._id,
      uri: music.uri,
      title: music.title,
      artist: music.artist,
    },
  });
}

async function createAlbum(req, res) {

    const { title, musics } = req.body;

    const album = await albumModel.create({
      title,
      artist:req.user.id,
      musics: musics,
    });

    res.status(201).json({
      message: "Album created successfully",
      album,
    });
}

async function getAllMusics(req,res) {
    const musics=await musicModel.find().populate("artist")
    res.status(200).json({
        message:"music fetched successfully",
        musics:musics,
    })
    
}

async function getAllAlbums(req,res){
    const albums= await albumModel.find().populate("artist","username email").populate("musics")
    res.status(200).json({
        message:"Albums fetched succesfully",
        albums:albums
    })
}
module.exports = { createMusic, createAlbum,getAllMusics,getAllAlbums };
