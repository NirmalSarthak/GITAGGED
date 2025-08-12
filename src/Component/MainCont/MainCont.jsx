import React from "react";
import "./MainCont.css";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Samebutton from "../Samebutton/Samebutton";
import { FaInstagram } from "react-icons/fa";
import { FaFacebook } from "react-icons/fa";
import img1 from "../../assets/images/President-GiTAGGED.jpg";
import img2 from "../../assets/images/GiTAGGED-Geographical-Indications.jpg";
import img3 from "../../assets/images/Mysore-Maharaja-GiTAGGED.jpg";
import img4 from "../../assets/images/Sudha-Murthy-GiTAGGED.jpg";
import img5 from "../../assets/images/Delivery-GiTAGGED.jpg";
import img6 from "../../assets/images/Regional-Delicacies-GiTAGGED-Hp.jpg";
import img7 from "../../assets/images/GI-TAG-Cereals-Pulses.jpg";
import img8 from "../../assets/images/Indian-Spices-GiTAGGED-hp.jpg";
import img9 from "../../assets/images/Jaggery-GiTAGGED-hp.jpg";
import img10 from "../../assets/images/Beverages-GI-TAG.jpg";
import img11 from "../../assets/images/Gajapati-Banner-HP.jpg";
import img12 from "../../assets/images/Procurement-HP.jpg";
import img13 from "../../assets/images/Google-Play-Store-GiTAGGED-.png";
import img14 from "../../assets/images/GiTAGGED-Handicraft-HP.jpg";
import img15 from "../../assets/images/Gi-TAG-Painting-Banner-HP..jpg";
import img16 from "../../assets/images/GiTAGGED-Wall-Hangings-HP.jpg";
import img17 from "../../assets/images/Why-Geographical-Indications_New.jpg";
import img18 from "../../assets/images/Geographical-Indication_new_two.jpg";
import img19 from "../../assets/images/Cosmetics-Beauty-Banner-Gi-TAG-HP.jpg";
import img20 from "../../assets/images/Jewellery-Banner-Gi-TAG-HP.jpg";
import img21 from "../../assets/images/Geographical-Indications-Carpets-Bedsheets.jpg";
import img22 from "../../assets/images/Geographical-Indications-Comforters-and-Quilts.jpg";
import img23 from "../../assets/images/Geographical-Indications-Foldable-Beds.jpg";
import img24 from "../../assets/images/GiTAGGED-TODA-TRIBE-HP.jpg";
import img25 from "../../assets/images/Gi-TAGGED-Authentic-PASHMINA-HP.jpg";
import img26 from "../../assets/images/GiTAGGED-HANDMADE-STOLE-HP.jpg";
import img27 from "../../assets/images/GiTAGGED-HANDMADE-SHAWLS-HP.jpg";
import img28 from "../../assets/images/GiTAG-Salwar-Suits-HP.jpg";
import img29 from "../../assets/images/Gi-Tag-Sarees-HP.jpg";
import img30 from "../../assets/images/Lahauli-Socks.jpg";
import img31 from "../../assets/images/GiTAGGED-Cotton-Icon-.HP_.jpg";
import img32 from "../../assets/images/GiTAGGED-Cotton-Silk-Icon.-hp.jpg";
import img33 from "../../assets/images/GiTAGGED-Silk-Icon-.HP_.jpg";
import img34 from "../../assets/images/GiTAGGED-Ikat-Icon-.HP_.jpg";
import img35 from "../../assets/images/GiTAGGED-Handblock-Icon-.HP_.jpg";
import img36 from "../../assets/images/GiTAGGED-Embroidery-Icon-.HP_.jpg";
import img37 from "../../assets/images/License-HP.png";


function MainCont() {
  return (
    <div className="mainc">
      <div className="head-info">
        <p>We Understand</p>
        <p className="bold1">"the Place, the Producer & the Product"</p>
      </div>

      {/* Events */}

      <div className="Events">
        <Container fluid>
          <Row>
            <Col className="p-1" xs={6} md={3}>
              <img src={img1} alt="img1" className="imgs" />
            </Col>
            <Col className="p-1" xs={6} md={3}>
              <img src={img2} alt="img2" className="imgs" />
            </Col>
            <Col className="p-1" xs={6} md={3}>
              <img src={img3} alt="img3" className="imgs" />
            </Col>
            <Col className="p-1" xs={6} md={3}>
              <img src={img4} alt="img4" className="imgs" />
            </Col>
          </Row>
        </Container>
      </div>
      {/* Direction */}

      <div className="dire">
        <p className="dhead">Gi TAG, A Mark of Authenticity</p>
        <p className="b1">
          from the very Land to your Hand{" "}
          <span className="top">
            <p>®</p>
          </span>
        </p>

        <p className="visit">
          📍​​Visit Us :{" "}
          <span>
            {" "}
            HSR Layout, Bengaluru,{" "}
            <a target="_blank" href="https://maps.app.goo.gl/N85eTSiecRgcffMF8">
              Get-Directions
            </a>
          </span>
        </p>
      </div>

      {/* Delivery */}

      <div className="Delivery my-4">
        <img src={img5} alt="Delivery" />
      </div>

      {/* Groceries */}

      <div className="Groceries mt-5 mb-4">
        <p className="Ghead">India's Regional Gi Tag Groceries</p>

        <p className="Gline m-0">Chilli is not just “A” Chilli &</p>
        <p className="Gline m-0">Pepper is not just “A” Pepper</p>
      </div>

      <div className="Gphotos">
        <Container fluid>
          <Row>
            <Col className="p-1 right" xs={6} md={6} lg={4}>
              <a href="">
                <img className="isize" src={img6} alt="" />
              </a>
            </Col>
            <Col className="p-1 left" xs={6} md={6} lg={4}>
              <a href="">
                <img className="isize" src={img7} alt="" />
              </a>
            </Col>
            <Col className="p-1" xs={12} md={12} lg={4}>
              <a href="">
                <img className="isize" src={img8} alt="" />
              </a>
            </Col>
          </Row>
          <Row>
            <Col className="p-1 right" xs={6} md={6} lg={4}>
              <a href="">
                <img className="isize" src={img9} alt="" />
              </a>
            </Col>
            <Col className="p-1 left" xs={6} md={6} lg={4}>
              <a href="">
                <img className="isize" src={img10} alt="" />
              </a>
            </Col>
            <Col className="p-1" xs={12} md={12} lg={4}>
              <div className="info-text">
                <p className="mb-2">
                  Ever Wondered! Why, famous Products have a Name of a Village
                  or a City prefixed to them? Well, its time to find out.
                </p>
                <p className="ulhead mb-2">Mandates We Follow</p>
                <ul className="ulist">
                  <li>Ensured Geographical Indicated Origin.</li>
                  <li>Unique Qualities from that Origin.</li>
                  <li>GiTAGGED Agro Plant of International Std.</li>
                  <li>"NO VENDOR MECHANISM"</li>
                  <li>Zero Tolerance to Adulteration.</li>
                  <li>Symbol of Purity & Authenticity.</li>
                  <li>Centuries of Regional History.</li>
                  <li>Products Validated by FIELD VISITS.</li>
                </ul>
              </div>
            </Col>
          </Row>
        </Container>
      </div>

      {/* Gajapati */}

      <div className="Gajapati">
        <img className="Gajapati1" src={img11} alt="Gajapati" />
        <img className="Gajapati2" src={img12} alt="Gajapati2" />
      </div>

      {/* Follow */}

      <div className="follow mb-5">
        <Container fluid>
          <Row>
            <Col sm={12} md={6} lg={6}>
              <div className="d-flex flex-column justify-content-center">
                <p className="logop">Like, Follow & Share</p>

                <div className="Medialogo2 d-flex justify-content-center">
                  <a
                    href="https://www.instagram.com/gi_tagged/"
                    className="yt2"
                  >
                    <div className="youtube2">
                      <FaInstagram size={32} className="ycolor2" />
                    </div>
                  </a>

                  <a href="https://www.facebook.com/GiTAGGED/" className="fc2">
                    <div className="facebook2">
                      <FaFacebook size={32} className="fcolor2" />
                    </div>
                  </a>
                </div>
              </div>
            </Col>

            <Col sm={12} md={6} lg={6}>
              <div className="play d-flex flex-column justify-content-end">
                <div className="down">
                  <p className="dg-text">Download the Mobile App</p>
                </div>
                <a
                  className="aplay"
                  href="https://play.google.com/store/apps/details?id=com.gi.gitagged"
                >
                  <img className="playst" src={img13} alt="" />
                </a>
              </div>
            </Col>
          </Row>
        </Container>
      </div>

      {/* Arts and crafts */}

      <div className="Arts">
        <div className="Arts-info d-flex flex-column">
          <p className="Ahead">Gi Tag Arts & Crafts</p>
          <p className="Adisc">
            Legacy journeyed through ages, carefully preserved & handed over to
            YOU
          </p>
        </div>

        <div className="Aphotos">
          <Container fluid>
            <Row>
              <Col sm={12} md={4} className="p-2">
                <a href="">
                  <img className="artpho" src={img14} alt="" />
                </a>
              </Col>
              <Col sm={12} md={4} className="p-2">
                <a href="">
                  <img className="artpho" src={img15} alt="" />
                </a>
              </Col>
              <Col sm={12} md={4} className="p-2">
                <a href="">
                  <img className="artpho" src={img16} alt="" />
                </a>
              </Col>
            </Row>
          </Container>
        </div>
      </div>

      <div className="leaf-history">
        <div className="leaf">
          <p>♠ A leaf from Indian History</p>
          <p>
            The Dhokra craft of Bastar District of Chhattisgarh state, even
            today follows the same process and technique as that of the famous
            Dancing Girl sculpture, found in the city of Mohenjo-Daro of Indus
            Valley Civilization dating 2300–1750 BC, exemplifying the unbroken
            legacy of the Heritage.
          </p>
        </div>
      </div>

      <div className="why-gitaged">
        <div className="why-img">
          <img className="f-whyimg" src={img17} alt="" />
          <img className="s-whyimg" src={img18} alt="" />
        </div>

        <div className="why-info">
          <p className="why-head my-2">
            My Land, My History, My Heritage, My Pride
          </p>
          <p className="why-desc">I am GiTAGGED, I am INDIA</p>
        </div>
      </div>

      <div className="connecting-world">
        <p>Connecting World by its Roots® #GITAGGED</p>
      </div>

      {/* Jwellery , Cosmetics */}

      <div className="jwellary-cosm">
        <div className="Arts">
          <div className="Arts-info d-flex flex-column mar-jw">
            <p className="Ahead">Personal care</p>
            <p className="Adisc">Glorious is Glamorous®</p>
          </div>

          <div className="Aphotos">
            <Container fluid>
              <Row>
                <Col sm={12} md={6} className="p-2">
                  <a href="">
                    <img className="artpho jwelcosm" src={img19} alt="" />
                  </a>
                </Col>
                <Col sm={12} md={6} className="p-2">
                  <a href="">
                    <img className="artpho jwelcosm" src={img20} alt="" />
                  </a>
                </Col>
              </Row>
            </Container>
          </div>
        </div>
      </div>

      {/* Home Linen */}

      <div className="home-linenstore">
        <div className="homelin-head">
          <p className="home-linen">Home Linen</p>
          <p className="home-linenp">ITS A BEAUTIFUL DAY</p>
        </div>

        <div className="linen-comp">
          <Container fluid>
            <Row>
              <Col xs={12} sm={12} md={4} className="p-2 ">
                <div className="linbox wbor">
                  <a href="">
                    <img className="linimg" src={img21} alt="" />
                  </a>
                </div>
              </Col>
              <Col xs={6} sm={6} md={4} className="p-2 ">
                <div className="linbox wbor">
                  <a href="">
                    <img className="linimg" src={img22} alt="" />
                  </a>
                </div>
              </Col>
              <Col xs={6} sm={6} md={4} className="p-2 ">
                <div className="linbox wbor">
                  <a href="">
                    <img className="linimg" src={img23} alt="" />
                  </a>
                </div>
              </Col>
            </Row>
          </Container>
        </div>
      </div>

      {/* Fashion */}

      <div className="Fashion">
        <div className="Arts-info d-flex flex-column mar-jw">
          <p className="Ahead">Fashion & Clothing</p>
          <p className="Adisc">HERITAGE IN EVERY YARN</p>
        </div>

        <div className="Fash-cont">
          <Container fluid>
            <Row>
              <Col xs={6} sm={6} md={2} lg={2} className="fa-pa">
                <a href="">
                  <img className="artpho jwelcosm" src={img24} alt="" />
                </a>
                <Samebutton textb={"DUPATTA"} colorl={"#C4D8A9"} />
              </Col>
              <Col xs={6} sm={6} md={2} lg={2} className="fa-pa">
                <a href="">
                  <img className="artpho jwelcosm" src={img25} alt="" />
                </a>
                <Samebutton textb={"PASHMINA"} colorl={"#9CCBD8"} />
              </Col>
              <Col xs={6} sm={6} md={2} lg={2} className="fa-pa">
                <a href="">
                  <img className="artpho jwelcosm" src={img26} alt="" />
                </a>
                <Samebutton textb={"STOLES"} colorl={"#F4CE9A"} />
              </Col>
              <Col xs={6} sm={6} md={2} lg={2} className="fa-pa">
                <a href="">
                  <img className="artpho jwelcosm" src={img27} alt="" />
                </a>
                <Samebutton textb={"SHAWLS"} colorl={"#E9C4BA"} />
              </Col>
              <Col xs={6} sm={6} md={2} lg={2} className="fa-pa">
                <a href="">
                  <img className="artpho jwelcosm" src={img28} alt="" />
                </a>
                <Samebutton textb={"SALWAR"} colorl={"#EDEBE7"} />
              </Col>
              <Col xs={6} sm={6} md={2} lg={2} className="fa-pa">
                <a href="">
                  <img className="artpho jwelcosm" src={img29} alt="" />
                </a>
                <Samebutton textb={"SAREES"} colorl={"#D0D3BC"} />
              </Col>
            </Row>
          </Container>
        </div>
      </div>

      {/* Socks */}

      <div className="socks">
        <Container fluid>
          <Row>
            <Col md={4}>
              <div className="so-img">
                <img src={img30} alt="" />
              </div>
            </Col>

            <Col>
              <div className="so-info">
                <div className="so-head m-1">Lahauli Hand Knitted Socks</div>
                <div className="so-info-desc m-2">
                  Lahauli Socks is a Specialty of women folks from villages of
                  Kullu, Lahaul and Spiti. The Socks are Hand Knitted with
                  indigenous Wool depicting traditional Motif of the Lahaul &
                  Spiti region of Himachal Pradesh.
                </div>
                <Samebutton textb={"Shop now"} colorl={"#EDEBE7"} />
              </div>
            </Col>
          </Row>
        </Container>
      </div>

      {/* Category */}

      <div className="Category">
        <div className="Arts-info d-flex flex-column mar-jw">
          <p className="Ahead">Shop by category</p>
        </div>

        <Container fluid>
          <Row>
            <Col xs={6} sm={6} md={2} className="p-0">
              <div className="d-flex flex-column p-1">
                <div className="cate-img">
                  <a href="">
                    <img src={img31} alt="" />
                  </a>
                </div>
                <div className="cate-info">Cotton</div>
              </div>
            </Col>
            <Col xs={6} sm={6} md={2} className="p-0">
              <div className="d-flex flex-column p-1">
                <div className="cate-img">
                  <a href="">
                    <img src={img32} alt="" />
                  </a>
                </div>
                <div className="cate-info">Cotton Silk</div>
              </div>
            </Col>
            <Col xs={6} sm={6} md={2} className="p-0">
              <div className="d-flex flex-column p-1">
                <div className="cate-img">
                  <a href="">
                    <img src={img33} alt="" />
                  </a>
                </div>
                <div className="cate-info">Silk</div>
              </div>
            </Col>
            <Col xs={6} sm={6} md={2} className="p-0">
              <div className="d-flex flex-column p-1">
                <div className="cate-img">
                  <a href="">
                    <img src={img34} alt="" />
                  </a>
                </div>
                <div className="cate-info">Ikat & Bandhani</div>
              </div>
            </Col>
            <Col xs={6} sm={6} md={2} className="p-0">
              <div className="d-flex flex-column p-1">
                <div className="cate-img">
                  <a href="">
                    <img src={img35} alt="" />
                  </a>
                </div>
                <div className="cate-info">HandBlock</div>
              </div>
            </Col>
            <Col xs={6} sm={6} md={2} className="p-0">
              <div className="d-flex flex-column p-1">
                <div className="cate-img">
                  <a href="">
                    <img src={img36} alt="" />
                  </a>
                </div>
                <div className="cate-info">Embroidery</div>
              </div>
            </Col>
          </Row>
        </Container>
      </div>

      {/* map info */}

      <div className="ma-vi-or my-4">
        <Container fluid>
          <Row>
            <Col md={4} className="map-pa">
              <div className="map">
                <iframe
                  className="ifram-map"
                  src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d15928830.255312212!2d77.634729!3d12.915782!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae148c493845eb%3A0x9e68143c47ce38f3!2sGiTAGGED%C2%AE%20%7C%20Geographical%20Indications%2C%20India!5e0!3m2!1sen!2sus!4v1738219752234!5m2!1sen!2sus"
                  allowfullscreen=""
                  referrerpolicy="no-referrer-when-downgrade"
                ></iframe>{" "}
              </div>
            </Col>

            <Col md={4} className="map-pa">
              <div className="vision">
                <div className="vhead">THE VISION</div>
                <div className="vdesc">
                  To create, A Happy Family, A Happy Village & A Strong Rural
                  India, resulting in a vibrant consumer world.
                </div>
              </div>
            </Col>

            <Col md={4} className="map-pa">
              <div className="glob">
                <div className="ghead">GLOBAL ASSOCIATION</div>
                <div className="ghigh">
                  <a href="">
                    <p>oriGIn</p>
                  </a>
                </div>
                <div className="gdesc">
                  Organization For An International Geographical Indications
                  Network, Geneva, Switzerland
                </div>
              </div>
            </Col>
          </Row>
        </Container>
      </div>

      {/* Media */}

      <div className="Media">
        <div className="Mhead">
          <p>IN MEDIA</p>
        </div>

        <div className="Mlink">
          <Container fluid>
            <Row>
              <Col xs={6} sm={4} md={4} lg={2} className="Ml-pa">
                <div className="news">
                  <a href="">
                    <p>INDIAN EXPRESS</p>
                  </a>
                </div>
              </Col>
              <Col xs={6} sm={4} md={4} lg={2} className="Ml-pa">
                <div className="news">
                  <a href="">
                    <p>TIMES OF INDIA</p>
                  </a>
                </div>
              </Col>
              <Col xs={6} sm={4} md={4} lg={2} className="Ml-pa">
                <div className="news">
                  <a href="">
                    <p>NEWS MINUTE</p>
                  </a>
                </div>
              </Col>
              <Col xs={6} sm={4} md={4} lg={2} className="Ml-pa">
                <div className="news">
                  <a href="">
                    <p>UDAYAVANI</p>
                  </a>
                </div>
              </Col>
              <Col xs={6} sm={4} md={4} lg={2} className="Ml-pa">
                <div className="news">
                  <a href="">
                    <p>KARNATAKA.COM</p>
                  </a>
                </div>
              </Col>
              <Col xs={6} sm={4} md={4} lg={2} className="Ml-pa">
                <div className="news">
                  <a href="">
                    <p>B'LORE FIRST</p>
                  </a>
                </div>
              </Col>
            </Row>
          </Container>
        </div>
      </div>

      {/* Heritage journey */}

      <div className="Heri">
        <div className="heri-head">
          <p>THE JOURNEY OF HERITAGE</p>
        </div>

        <div className="Heri-info">
          <Container fluid>
            <Row className="heri-row">
              <Col className="he-pa">
                <div className="hbox">
                  <div className="hb-head">
                    What is the abbreviation of GI Tag ?
                  </div>
                  <div className="hb-desc">
                    <p>GI stands for “Geographical Indications”</p>
                  </div>
                </div>
              </Col>
              <Col className="he-pa">
                <div className="hbox">
                  <div className="hb-head">
                    What does Geographical Indications Tag indicate?
                  </div>
                  <div className="hb-desc">
                    <p>A geographical area or a Region indicating uniqueness in a
                    Product, which cannot be replicated anywhere else in the
                    world with the exact qualities and specialties.</p>
                  </div>
                </div>
              </Col>
              <Col className="he-pa">
                <div className="hbox">
                  <div className="hb-head">What are GI Tagged Products?</div>
                  <div className="hb-desc">
                    <p>Products that which obtain unique quality from a specific
                    region due to traditional practices, vegetation, topography
                    and have been in existence for centuries exemplifying the
                    Heritage and Culture of a Region and its people.</p>
                  </div>
                </div>
              </Col>
              <Col className="he-pa">
                <div className="hbox">
                  <div className="hb-head">
                    For What Type of Products, GI Tag is Used?
                  </div>
                  <div className="hb-desc">
                    <p>GI Tag is conferred for Agricultural Products, Handlooms &
                    Textiles, Foodstuffs, Wine and Spirit and Handicrafts.</p>
                  </div>
                </div>
              </Col>
            </Row>

            <Row className="heri-row">
              <Col className="he-pa he-pa2">
                <div className="hbox">
                  <div className="hb-head">GI Tag is Given by Whom?</div>
                  <div className="hb-desc">
                    <p>
                    The Indian Parliament passed Geographical Indications of
                    Goods (Registration and Protection) Act in December 1999.
                    The Act is administered by the Controller General of
                    Patents, Designs and Trade Marks, who is also the Registrar
                    of Geographical Indications.
                    </p>
                  </div>
                </div>
              </Col>
              <Col className="he-pa he-pa2">
                <div className="hbox">
                  <div className="hb-head">
                    How many GI Tagged Products are there in the World?
                  </div>
                  <div className="hb-desc">
                    <p>
                    There are around 30,000 GI Tagged Products in the World, to
                    name a few, Champagne from the Champagne region of France,
                    Tequila from the city of Tequila, Mexico, Swiss made
                    Watches, Antep Baklava sweet of Turkey, Parmigiano-Reggiano
                    Cheese produced in the provinces of Parma and Reggio Emilia
                    of Italy.
                    </p>
                  </div>
                </div>
              </Col>
              <Col className="he-pa he-pa2">
                <div className="hbox">
                  <div className="hb-head">To a customer?</div>
                  <div className="hb-desc">
                  <p>A product conferred with GI Tagged status answers all basic fundamental Questions to you, such as, the exact geographical area of the Product’s Origin, Uniqueness attributed from that region, Prescribed Manufacturing or Processing process, Communities involved in the making process, and most importantly ensures Authenticity and Quality negating false Trade practices and Bogus claims.</p>
                  </div>
                </div>
              </Col>
            </Row>
          </Container>
        </div>
      </div>

      {/* Note */}

      <div className="Note">
        <p>Note : Period of Origin for each product is noted from Statement of Case of GI Registry Document and also from digital sources .</p>
        <hr />
      </div>

      {/* About */}

      <div className="Conclude-about">
          <Container fluid>
            <Row className="AboutRow">
              <Col md={4} className="p-0">

              <div className="d-flex flex-column AboutUs">
                <div className="About-head">About us</div>
                <div className="About-desc1">GiTAGGED® is India’s or perhaps world’s first Company envisioned to Connect all Gi Tagged products of the country by following the mandates as indicated in the GI Registry as per Geographical Indications of Goods (Registration and Protection) Act 1999.</div>
                <div className="About-desc2">We take pride in our efforts to connect people back to their Roots & at the same time we make sincere efforts to provide every National with exceptional quality products without any compromise.  Tejas SJ, CEO</div>
              </div>
              
              </Col>
              <Col md={4} className="p-0">

              <div className="d-flex flex-column Product">

                <div className="prod-head"><p>VIEW THE PRODUCT LIVE BEFORE YOU BUY IT</p></div>
                <div className="prod-info">FOR REAL-TIME PRODUCT IMAGES OR VIDEO, WHATSAPP US ON +91-7760300248</div>
                <div className="prod-certi"><img src={img37} alt="" /></div>
              </div>
              
              </Col>
              <Col md={4} className="p-0">

              <div className="d-flex flex-column Vendor">
                <div className="About-head">No Vendor Mechanism</div>
                <div className="About-desc1">All products are developed or procured from the company’s region specific Strategic Business Units called as GI Panchayats,  a forum of Artisans, Weavers, Producers, and from Region specific Master Artisans, co-operatives, NGO’s, Individuals or companies striving for upliftment of the product, ensuring Accountability, Exclusivity, Quality and Affordability</div>

                <div className="About-head">Reviews & Feedback</div>
                <div className="About-desc1">We value your Reviews and Feedback, it helps us to do better Everyday.</div>
                
              </div>
              
              </Col>
            </Row>
          </Container>
      </div>

    </div>
  );
}

export default MainCont;
