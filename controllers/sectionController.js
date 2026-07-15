import * as SectionModel from "../models/sectionModel.js";

// GET SECTIONS
export const getSections = async (req, res) => {
  try {
    const sections = await SectionModel.getSections();

    res.json({
      success: true,
      data: sections,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// CREATE SECTION
export const createSection = async (req, res) => {
  try {
    const image = req.file
      ? `${process.env.BASE_URL}/uploads/sections/${req.file.filename}`
      : "";

    const id = await SectionModel.createSection(
      req.body.sectionName,
      image
    );

    const section = await SectionModel.getSectionById(id);

    res.status(201).json({
      success: true,
      data: section,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ADD SECTION
export const addSection = async (req, res) => {
  try {
    const { sectionName } = req.body;

    if (!sectionName) {
      return res.status(400).json({
        success: false,
        message: "Section name required",
      });
    }

    const image = req.file
      ? `${process.env.BASE_URL}/uploads/sections/${req.file.filename}`
      : "";

    const id = await SectionModel.createSection(
      sectionName,
      image
    );

    const newSection =
      await SectionModel.getSectionById(id);

    res.status(201).json({
      success: true,
      message: "Section added successfully",
      data: newSection,
    });
  } catch (error) {
    console.error("ADD SECTION ERROR:", error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// REORDER SECTIONS
export const reorderSections = async (req, res) => {
  try {
    const { sections } = req.body;

    for (const item of sections) {
      await SectionModel.reorderSection(
        item.id,
        item.position
      );
    }

    res.status(200).json({
      success: true,
      message: "Sections reordered successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// import Section from "../models/Section.js";

// // GET SECTIONS
// export const getSections = async (req, res) => {
//   try {
//     const sections = await Section.find().sort({
//       position: 1,
//     });

//     res.json({
//       success: true,
//       data: sections,
//     });
//   } catch (error) {
//     res.status(500).json({
//       success: false,
//       message: error.message,
//     });
//   }
// };

// // CREATE SECTION
// export const createSection = async (req, res) => {
//   try {
//     const section = new Section({
//       sectionName: req.body.sectionName,

//       // STORE IMAGE URL
//       image: req.file
//         ? `${process.env.BASE_URL}/uploads/${req.file.filename}`
//         : "",
//     });

//     await section.save();

//     res.status(201).json({
//       success: true,
//       data: section,
//     });
//   } catch (error) {
//     res.status(500).json({
//       success: false,
//       message: error.message,
//     });
//   }
// };

// // ADD SECTION
// export const addSection = async (req, res) => {
//   try {
//     const { sectionName } = req.body;

//     if (!sectionName) {
//       return res.status(400).json({
//         success: false,
//         message: "Section name required",
//       });
//     }

//     const image = req.file
//       ? `${process.env.BASE_URL}/uploads/${req.file.filename}`
//       : "";

//     const newSection = new Section({
//       sectionName,
//       image,
//     });

//     await newSection.save();

//     res.status(201).json({
//       success: true,
//       message: "Section added successfully",
//       data: newSection,
//     });
//   } catch (error) {
//     console.log("ADD SECTION ERROR:", error);

//     res.status(500).json({
//       success: false,
//       message: error.message,
//     });
//   }
// };

// // REORDER SECTIONS
// export const reorderSections = async (
//   req,
//   res
// ) => {
//   try {
//     const { sections } = req.body;

//     for (const item of sections) {
//       await Section.findByIdAndUpdate(
//         item.id,
//         {
//           position: item.position,
//         }
//       );
//     }

//     res.status(200).json({
//       success: true,
//       message:
//         "Sections reordered successfully",
//     });
//   } catch (error) {
//     res.status(500).json({
//       success: false,
//       message: error.message,
//     });
//   }
// };