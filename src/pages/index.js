import React from "react"
import { Link } from "gatsby"
import { StaticImage } from "gatsby-plugin-image"

import Layout from "../components/layout"
import Seo from "../components/seo"
import Button from "../components/button"

class IndexPage extends React.Component {
  render() {
    const siteTitle = "Kevin Chau"

    return (
      <Layout location={this.props.location} title={siteTitle}>
        <Seo
          title="Home"
          keywords={[`blog`, `gatsby`, `javascript`, `react`]}
        />
        <StaticImage
          className="ProfilePicture"
          layout="constrained"
          formats={["auto", "webp", "avif"]}
          src="../images/profile.png"
          alt="Large Profile picture"
        />      
        <h1>
          Hey people{" "}
          <span role="img" aria-label="wave emoji">
            👋
          </span>
        </h1>
        <p>This is my website!</p>
        <Link to="/blog/">
          <Button marginTop="35px">Go to Blog</Button>
        </Link>
      </Layout>
    )
  }
}

export default IndexPage
