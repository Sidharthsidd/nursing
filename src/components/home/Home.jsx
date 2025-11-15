import React, { useEffect, useRef, useState } from "react";
import { Box, Container, Typography, Button, Table, TableBody, TableCell, TableContainer, TableRow, Paper } from "@mui/material";
import { ArrowForward, School, Info } from "@mui/icons-material";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/autoplay";
import { Autoplay } from "swiper/modules";

export default function CollegeBanner() {

  const [showForm,setshowForm]=useState(false)
  const timerRef = useRef(null)


  useEffect(() => {
  timerRef.current = setTimeout(() => {
    setshowForm(true);
  }, 5000);

  return () => clearTimeout(timerRef.current);
}, []);


  const cancel=()=>{
    setshowForm(false)
  
  }


  const images = [
    "/src/assets/img1.png",
    "/src/assets/img2.png",
    "/src/assets/img3.png",
  ];



  return (
    <Box sx={{ width: "100%", bgcolor: "grey.50" }}>
      <Box
        sx={{
          position: "relative",
          width: "100%",
          height: { xs: "500px", md: "600px" },
          overflow: "hidden",
          // background: "linear-gradient(to right, #fb923c, #fdba74)",
        }}
      >
      
        <Swiper
          slidesPerView={1}
          loop
          autoplay={{ delay: 3000 }}
          modules={[Autoplay]}
          style={{
            width: "100%",
            height: "100%",
            position: "absolute",
            top: 0,
            left: 0,
          }}
        >
          {images.map((img, index) => (
            <SwiperSlide key={index}>
              <Box
                component="img"
                src={img}
                alt={`Slide ${index + 1}`}
                sx={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  objectPosition: "center",
                }}
              />
            </SwiperSlide>
          ))}
        </Swiper>

       
        <Container
          maxWidth="lg"
          sx={{
            position: "relative",
            zIndex: 10,
            height: "100%",
            display: "flex",
            alignItems: "center",
          }}
        >
          <Box sx={{ maxWidth: "600px" }}>
            <Typography
              variant="h2"
              sx={{
                fontSize: { xs: "2rem", sm: "2.5rem", md: "3.5rem" },
                fontWeight: "bold",
                color: "grey.900",
                mb: 2,
                lineHeight: 1.2,
              }}
            >
              TOP 10 Nursing Colleges in Karnataka
            </Typography>
            <Typography
              variant="h5"
              sx={{
                fontSize: { xs: "1.25rem", md: "1.75rem" },
                fontWeight: 500,
                color: "grey.900",
                mb: 4,
              }}
            >
              Let's Delve into Eligibility and Fee Structure, Syllabus
            </Typography>
            <Button
              variant="contained"
              endIcon={<ArrowForward />}
              sx={{
                bgcolor: "grey.900",
                color: "white",
                px: 4,
                py: 1.5,
                fontSize: "1rem",
                fontWeight: 600,
                borderRadius: 2,
                textTransform: "uppercase",
                "&:hover": {
                  bgcolor: "grey.800",
                  transform: "scale(1.05)",
                },
                transition: "all 0.3s",
              }}
            >
              Learn More
            </Button>
          </Box>
        </Container>
      </Box>

     
      <Box sx={{ bgcolor: "#fbbf24", py: 2 }}>
        <Container maxWidth="lg">
          <Box
            sx={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: { xs: "center", md: "space-between" },
              alignItems: "center",
              gap: 2,
            }}
          >
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <School sx={{ fontSize: 20 }} />
              <Typography sx={{ fontWeight: 600, fontSize: "0.875rem" }}>
                Education
              </Typography>
            </Box>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <Info sx={{ fontSize: 20 }} />
              <Typography sx={{ fontWeight: 600, fontSize: "0.875rem" }}>
                All The Facts Information
              </Typography>
            </Box>
          </Box>
        </Container>
      </Box>

      {/* Content Section */}
      <Container maxWidth="lg" sx={{ py: 6 }}>
        <Box sx={{ maxWidth: "900px" }}>
          <Typography
            variant="h3"
            sx={{
              fontSize: { xs: "1.75rem", md: "2.5rem" },
              fontWeight: "bold",
              color: "grey.900",
              mb: 3,
            }}
          >
            Top 10 engineering colleges in karnataka 2025 | Karnatka Admissions and Fee Structure
          </Typography>



{/* form part */}

{showForm && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50">
          <div className="bg-white bg-opacity-90 rounded-lg shadow-xl p-8 w-full max-w-md">
            <h2 className="text-2xl font-bold mb-2 text-blue-700">Effortless Application Form Filling</h2>
            <p className="mb-6 text-center text-gray-600 font-medium">Apply for your nursing course—quick and easy!</p>
            <form>
              <label htmlFor="name" className="block font-semibold mb-1 text-blue-700">
                Name <span className="text-red-500">*</span>
              </label>
              <input id="name" type="text" placeholder="Your Name" required className="w-full mb-4 px-4 py-2 rounded-md border border-blue-300 focus:border-blue-700 focus:ring-blue-200" />
              <label htmlFor="phone" className="block font-semibold mb-1 text-blue-700">
                Phone <span className="text-red-500">*</span>
              </label>
              <input id="phone" type="tel" placeholder="Your Phone Number" required className="w-full mb-6 px-4 py-2 rounded-md border border-blue-300 focus:border-blue-700 focus:ring-blue-200" />
              <div className="flex gap-4 justify-between">
                <button onClick={cancel} type="button" className="border border-blue-500 text-blue-500 px-5 py-2 rounded hover:bg-blue-50 font-semibold transition">Cancel</button>
                <button type="submit" className="bg-blue-700 text-white px-6 py-2 rounded font-bold hover:bg-blue-800 transition">Submit</button>
              </div>
            </form>
          </div>
        </div>
      )}











          <Box sx={{ "& p": { mb: 2, lineHeight: 1.8, color: "grey.700" } }}>
            <Typography paragraph>
              <Box component="span" sx={{ fontWeight: 600 }}>
                Karnataka, often referred to as the "Silicon Valley of India,"
              </Box>{" "}
              boasts a plethora of Engineering colleges for the individuals, who itself 2024-25 has been
              marked with numerous applications for engineering programs. With multiple institutions offering
              high-quality education, selecting the right college can be a daunting task.
            </Typography>

            <Typography paragraph sx={{ fontWeight: 600, color: "grey.900" }}>
              Table of Contents
            </Typography>

            <Typography paragraph>
              Karnataka is a leading state in engineering education and is designed to introduce students to
              various disciplines. We discuss the{" "}
              <Box component="span" sx={{ fontWeight: 600 }}>
                top Engineering Colleges Bangalore, Mangalore, Mysore,
              </Box>{" "}
              and{" "}
              <Box component="span" sx={{ fontWeight: 600 }}>
                other key areas
              </Box>{" "}
              in Karnataka for students who are keen on pursuing engineering fields.
            </Typography>

            <Typography paragraph>
              We have compiled a thorough list of the{" "}
              <Box component="span" sx={{ fontWeight: 600 }}>
                top 10 engineering colleges in Karnataka
              </Box>
              . As usual in engineering courses, certain students discuss fees and location at the beginning,
              in that case, take a detailed look to study, understand the individual{" "}
              <Box component="span" sx={{ fontWeight: 600 }}>
                admission fees (Like KCET, JEE Advance, COMEDK
              </Box>
              ) and evaluation criteria for the{" "}
              <Box component="span" sx={{ fontWeight: 600 }}>
                Karnataka 2024-25 Admissions
              </Box>{" "}
              process.
            </Typography>

            <Typography paragraph>
              For those who are aiming for{" "}
              <Box component="span" sx={{ fontWeight: 600 }}>
                B.Tech or BE
              </Box>{" "}
              courses, it is significant to understand the{" "}
              <Box component="span" sx={{ fontWeight: 600 }}>
                eligibility criteria
              </Box>{" "}
              and programs. This comprehensive guide will take you through the best institutions to study,
              with a focus on aspects like{" "}
              <Box component="span" sx={{ fontWeight: 600 }}>
                curriculum, placement records, campus infrastructure,
              </Box>{" "}
              and{" "}
              <Box component="span" sx={{ fontWeight: 600 }}>
                scholarships
              </Box>
              .
            </Typography>
          </Box>

          {/* Highlight Table */}
          <Paper
            elevation={0}
            sx={{
              bgcolor: "#fff7ed",
              borderLeft: "4px solid #fb923c",
              p: 3,
              my: 4,
            }}
          >
            <Typography
              variant="h5"
              sx={{
                fontWeight: "bold",
                color: "grey.900",
                mb: 3,
              }}
            >
              Highlight Table Of Engineering Course
            </Typography>

            <TableContainer>
              <Table>
                <TableBody>
                  <TableRow>
                    <TableCell sx={{ fontWeight: 600, color: "grey.700", border: "none", py: 1.5 }}>
                      Program Name
                    </TableCell>
                    <TableCell sx={{ border: "none", py: 1.5 }}>B. Engineering</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell sx={{ fontWeight: 600, color: "grey.700", borderBottom: "1px solid #e5e7eb", py: 1.5 }}>
                      Courses Offered
                    </TableCell>
                    <TableCell sx={{ borderBottom: "1px solid #e5e7eb", py: 1.5 }}>
                      Computer Science (CS, IT), Electronics (EC, E&C), Civil, Mechanical, Aerospace
                      (Aeronautical), Biomedical, Chemical, Mechatronics, Instrumentation Engineering (EC)
                      and Geology
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell sx={{ fontWeight: 600, color: "grey.700", borderBottom: "1px solid #e5e7eb", py: 1.5 }}>
                      Average Fees
                    </TableCell>
                    <TableCell sx={{ borderBottom: "1px solid #e5e7eb", py: 1.5 }}>
                      INR= 50L- 2 Lakhs, INR= 16L- 2 Lakhs, Private INR= 50L - 4 Lakhs, Total for 4 Years
                      Around: INR= 15L - 20 L
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell sx={{ fontWeight: 600, color: "grey.700", borderBottom: "1px solid #e5e7eb", py: 1.5 }}>
                      Eligibility Criteria
                    </TableCell>
                    <TableCell sx={{ borderBottom: "1px solid #e5e7eb", py: 1.5 }}>
                      10th passed | physics, chemistry, and mathematics with a total score of 45 to 50%
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell sx={{ fontWeight: 600, color: "grey.700", borderBottom: "1px solid #e5e7eb", py: 1.5 }}>
                      Specialization
                    </TableCell>
                    <TableCell sx={{ borderBottom: "1px solid #e5e7eb", py: 1.5 }}>
                      Computer Science, Civil, Chemical, Mechanical, Electrical, Electronic and Communication
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell sx={{ fontWeight: 600, color: "grey.700", borderBottom: "1px solid #e5e7eb", py: 1.5 }}>
                      Entrance Exams
                    </TableCell>
                    <TableCell sx={{ borderBottom: "1px solid #e5e7eb", py: 1.5 }}>
                      JEE advanced/ mains, GATE, some entrance exams on institute level
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell sx={{ fontWeight: 600, color: "grey.700", border: "none", py: 1.5 }}>
                      Average Salary
                    </TableCell>
                    <TableCell sx={{ border: "none", py: 1.5 }}>3 to 25LPA</TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </TableContainer>
          </Paper>
        </Box>
      </Container>
    </Box>
  );
}