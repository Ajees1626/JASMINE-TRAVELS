import PageHero from '../components/PageHero'
import AboutSection from '../components/AboutSection'
import ScrollReveal from '../components/ScrollReveal'
import Footer from '../components/Footer'

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <main className="flex-1" role="main">
        <PageHero
          title="We follow a structured and quality"
          subtitle="Driven recruitment process to ensure that every candidate we provide meets or exceeds industry standards."
          ctaText="Contact us"
          ctaLink="/contact"
          bgImage="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=1920"
          align="left"
        />
        <section className="container-app py-12 sm:py-16 max-w-4xl mx-auto" aria-labelledby="about-heading">
          <ScrollReveal>
            <h2 id="about-heading" className="text-xl font-bold text-slate-800 mb-6 sm:mb-8 sm:text-2xl">About</h2>
            <div className="space-y-4 sm:space-y-6 text-slate-600 leading-relaxed text-sm sm:text-base">
            <p>
              Jasmine Travels was founded way back in the year 2000, by Mr. Haroon Rasheed and now
              under the dynamic leadership of Mr. Halimullah Khan, an electronics and communications
              engineer by academics situated at 8/9, F2, Bhagavath Singh Road, Paramakudi – 623707,
              Ramanathapuram District, State of Tamil Nadu with an aim to impart excellent technical
              training especially in the MEP sector for the younger generation and aspiring
              candidates hunting for an overseas employment opportunity.
            </p>
            <p>
              We, at Jasmine Travels have been providing support services in the recruitment sector
              and have been servicing a host of clients spread across the UAE, State of Kuwait,
              Qatar, Kingdom of Saudi Arabia, Kingdom of Bahrain, Malaysia and various top notch
              recruitment consultants in the state of Kerala and Tamil Nadu for all their staffing
              needs and have been taking utmost care to ensure deployment of the best quality
              resources to all our esteemed clients, thereby ensuring customer satisfaction and
              repeat business from existing clients.
            </p>
            <p>
              We are focussed on recruitment cuts across a majority of the industries like
              Hospitality, Health care, Oil and gas, Automobile, Civil, IT and facility management
              etc. Sourcing methods include Head Hunting for the high end recruitment, insertion of
              paper ads in leading newspapers, jingles in visual media, social media network and
              back support by an array of associates spread across different parts of the country
              for the mid level and lower end profiles. Recruitment procedure includes sourcing out
              appropriate profiles, screening, short listing and forwarding the best resumes to the
              client.
            </p>
            <p>
              We also have a fully furnished office and well equipped Trade Test Centre measuring
              around 3000 Sq Ft to test the skills of the candidates in their respective trade.
              Client interviews also can be arranged at the same venue for measuring the
              candidate&apos;s theoretical and technical skills. We also do have a full fledged team
              of staff to negotiate salaries with the candidates in appropriate cases, holding of
              Passports of selected candidates, Medical arrangements, visa stamping, emigration
              clearance etc so as to ensure early deployment of candidates after receiving visa.
            </p>
            <p>
              Our success solely lies on two major factors, i.e. making available the best resources
              as per the client&apos;s specification and timely delivery as we specify a TAT for
              closure.
            </p>
            <p>
              We are on the threshold of expanding our business by associating with other major
              consultants across Mumbai, Delhi, Chennai and Kerala, thereby increasing our client
              base with an aim to increase our business volume. We have our recruitment licence
              from the Ministry of External Affairs, New Delhi (B-1017/TN/PER/100/5/10249/2023).
            </p>
            <p>
              At this juncture, we humbly request your good self to provide us with an opportunity
              to showcase our skills by providing us your esteemed business patronage. You may
              feel free to revert for any queries or clarifications that you may have in this regard
              on the contact details given below. Our team of experts would only be too happy to
              attend any inquiries that you may have.
            </p>
            </div>
          </ScrollReveal>
        </section>

        {/* Alternating sections: left image/right content, then left content/right image */}
        <AboutSection
          imageLeft={true}
          imageSrc="https://images.unsplash.com/photo-1504280390367-361c596dc02f?w=800"
          imageAlt="Travel and scenic exploration"
          title="WE ARE JASMINE TRAVELS"
          titleHighlight="JASMINE TRAVELS"
        >
          <p>
            Founded in 2000 by Mr. Haroon Rasheed, and now led by Mr. Halimullah Khan, a skilled
            Electronics &amp; Communications Engineer, Jasmine Travels is dedicated to providing
            exceptional technical training and travel solutions. Based in Paramakudi, Tamil Nadu, we
            focus on helping aspiring candidates find overseas employment opportunities, especially
            in the MEP sector.
          </p>
        </AboutSection>

        <AboutSection
          imageLeft={false}
          imageSrc="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=800"
          imageAlt="Team in mountains"
          title="Driven by Quality, Backed by 100% Client Satisfaction."
          titleHighlight="Satisfaction."
        >
          <p>
            Our journey has expanded over the years, and we now proudly serve clients across UAE,
            Kuwait, Qatar, Saudi Arabia, Bahrain, Malaysia, and many recruitment consultants in
            Kerala and Tamil Nadu. We specialize in staffing services and ensure we deploy only the
            best candidates for a range of industries.
          </p>
        </AboutSection>

        <AboutSection
          imageLeft={true}
          imageSrc="https://images.unsplash.com/photo-1528605248644-14dd04022da1?w=800"
          imageAlt="Team with map outdoors"
          title="Serving Excellence Across Industries"
        >
          <p className="font-semibold text-slate-800 mb-2">Industry Sectors We Serve:</p>
          <ul>
            <li>Hospitality</li>
            <li>Healthcare</li>
            <li>Oil &amp; Gas</li>
            <li>Automobile</li>
            <li>Civil Engineering</li>
            <li>IT</li>
            <li>Facility Management</li>
          </ul>
        </AboutSection>

        <AboutSection
          imageLeft={false}
          imageSrc="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=800"
          imageAlt="Team outdoors"
          title="Right People, Right Place"
          titleHighlight="People"
        >
          <p>
            At Jasmine Travels, we go the extra mile to ensure that we find the right candidates by
            using a variety of sourcing methods, including head hunting, social media networks, and
            advertisements in leading newspapers and media. We thoroughly screen and shortlist
            candidates, ensuring only the best are presented to our clients. We also have a
            state-of-the-art Trade Test Centre where candidates can demonstrate their skills. In
            addition, we provide full support, including salary negotiations, medical arrangements,
            visa stamping, and emigration clearance, ensuring a smooth deployment process for our
            clients.
          </p>
        </AboutSection>

        <AboutSection
          imageLeft={true}
          imageSrc="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800"
          imageAlt="Travel and adventure"
          title="Tailored Manpower Solutions for Every Industry"
        >
          <ul>
            <li>We provide the best talent to match your industry needs.</li>
            <li>Timely service is at the core of our delivery.</li>
            <li>We use headhunting, social media, and proven sourcing channels.</li>
            <li>Each candidate undergoes rigorous screening and shortlisting.</li>
            <li>Hands-on skill assessments ensure quality and fit.</li>
          </ul>
        </AboutSection>

        <AboutSection
          imageLeft={false}
          imageSrc="https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=800"
          imageAlt="Travel and partnership"
          title="Enhancing Recruitment Services With Trusted Partners"
        >
          <p>
            We are excited to grow our business and partner with more consultants in Mumbai, Delhi,
            Chennai, and Kerala, further expanding our client base and services. We have our
            recruitment licence from the Ministry of External Affairs, New Delhi to better serve our
            clients. We invite you to connect with us and allow us the opportunity to assist you in
            your recruitment needs. Feel free to reach out for any queries — our team is always
            ready to help!
          </p>
        </AboutSection>
      </main>
      <Footer />
    </div>
  )
}
