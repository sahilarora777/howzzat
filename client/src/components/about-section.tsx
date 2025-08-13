import { motion } from 'framer-motion';
import { Target, Users, Award, Clock, Heart, Zap } from 'lucide-react';
import { Card } from '../components/ui/card';
import { CardContent } from '../components/ui/card';
import facilityOverheadImage from '../../../attached_assets/2024-01-21_1754908523152.jpg';

export function AboutSection() {
  const stats = [
    { icon: Users, value: '10,000+', label: 'Happy Players', color: 'green' },
    { icon: Award, value: '500+', label: 'Tournaments Hosted', color: 'blue' },
    { icon: Clock, value: '24/7', label: 'Available', color: 'orange' },
    { icon: Heart, value: '99%', label: 'Satisfaction Rate', color: 'red' }
  ];

  const values = [
    {
      icon: Target,
      title: 'Excellence',
      description: 'We strive for the highest standards in facilities and service delivery.',
      color: 'green'
    },
    {
      icon: Users,
      title: 'Community',
      description: 'Building a vibrant cricket community where everyone feels welcome.',
      color: 'blue'
    },
    {
      icon: Zap,
      title: 'Innovation',
      description: 'Constantly upgrading our facilities with the latest technology.',
      color: 'orange'
    }
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="relative py-20 px-4 bg-deep-charcoal">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h1 className="text-5xl md:text-6xl font-black mb-6 text-golden-light">
              About <span className="cricket-text-gradient">HOWZZAT</span>
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              India's premier box cricket destination, where passion meets professionalism
            </p>
          </motion.div>
          {/* Stats Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-deep-navy border border-golden-light rounded-xl p-6 text-center hover:border-cricket-green transition-all duration-300 shadow-lg hover:shadow-xl"
              >
                <div className={`w-12 h-12 ${
                  stat.color === 'green' ? 'bg-cricket-green/20' : 
                  stat.color === 'blue' ? 'bg-blue-900/30' : 
                  stat.color === 'orange' ? 'bg-orange-400/20' : 'bg-red-900/30'
                } rounded-full flex items-center justify-center mx-auto mb-4`}>
                  <stat.icon className={`h-6 w-6 ${
                    stat.color === 'green' ? 'text-cricket-green' : 
                    stat.color === 'blue' ? 'text-blue-400' : 
                    stat.color === 'orange' ? 'text-orange-400' : 'text-red-400'
                  }`} />
                </div>
                <div className="text-2xl md:text-3xl font-black text-golden-light mb-2">{stat.value}</div>
                <div className="text-gray-300 text-sm">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 px-4 bg-deep-navy">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-black text-golden-light mb-6">Our Story</h2>
              <div className="space-y-6 text-gray-300">
                <p>
                  Founded in 2020 with a vision to revolutionize box cricket in India, Howzzat has grown from a single facility to become the most trusted name in indoor cricket.
                </p>
                <p>
                  Our journey began with a simple belief: cricket should be accessible to everyone, regardless of weather conditions or time constraints. We've created a space where players of all skill levels can enjoy the game they love.
                </p>
                <p>
                  Today, we're proud to host thousands of matches every month, from casual games among friends to competitive tournaments that attract teams from across the region.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="relative overflow-hidden rounded-2xl shadow-2xl">
                <img 
                  src={facilityOverheadImage}
                  alt="Overhead View of Our Multi-Sport Facility" 
                  className="w-full h-96 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900/60 to-transparent"></div>
                <div className="absolute bottom-6 left-6 text-white">
                  <h3 className="text-xl font-black mb-2">Where Dreams Take Flight</h3>
                  <p className="text-sm opacity-90">Professional multi-sport facility with premium amenities</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 px-4 bg-gradient-to-br from-cricket-green to-blue-900">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-black text-golden-light mb-6">Our Values</h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              The principles that guide everything we do
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                viewport={{ once: true }}
              >
                <Card className="bg-deep-navy border-golden-light hover:border-cricket-green transition-all duration-300 transform hover:-translate-y-2 h-full shadow-lg hover:shadow-xl">
                  <CardContent className="p-8">
                    <div className={`w-16 h-16 ${
                      value.color === 'green' ? 'bg-cricket-green/20' : 
                      value.color === 'blue' ? 'bg-blue-900/30' : 'bg-orange-400/20'
                    } rounded-full flex items-center justify-center mb-6`}>
                      <value.icon className={`h-8 w-8 ${
                        value.color === 'green' ? 'text-cricket-green' : 
                        value.color === 'blue' ? 'text-blue-400' : 'text-orange-400'
                      }`} />
                    </div>
                    <h3 className="text-2xl font-black text-golden-light mb-4">{value.title}</h3>
                    <p className="text-gray-300 leading-relaxed">{value.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 px-4 bg-deep-navy">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-black text-golden-light mb-6">Meet Our Team</h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Passionate cricket enthusiasts dedicated to your experience
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { name: 'Rajesh Kumar', role: 'Founder & CEO', experience: '15+ years in sports management', color: 'green' },
              { name: 'Priya Sharma', role: 'Operations Head', experience: 'Former state-level cricketer', color: 'blue' },
              { name: 'Amit Singh', role: 'Facility Manager', experience: 'Ex-cricket coach & ground expert', color: 'orange' }
            ].map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                viewport={{ once: true }}
              >
                <Card className="bg-deep-navy border-golden-light hover:border-cricket-green transition-all duration-300 transform hover:-translate-y-2 shadow-lg hover:shadow-xl">
                  <CardContent className="p-8 text-center">
                    <div className={`w-20 h-20 cricket-gradient rounded-full mx-auto mb-6 flex items-center justify-center`}>
                      <span className="text-2xl font-black text-white">{member.name.split(' ').map(n => n[0]).join('')}</span>
                    </div>
                    <h3 className="text-xl font-black text-golden-light mb-2">{member.name}</h3>
                    <p className="text-cricket-green mb-3 font-semibold">{member.role}</p>
                    <p className="text-gray-300 text-sm">{member.experience}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-cricket-green to-orange-400">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-black text-golden-light mb-8">Our Mission</h2>
            <p className="text-xl text-gray-300 leading-relaxed mb-8">
              "To make cricket accessible to everyone by providing world-class facilities, fostering community spirit, and creating unforgettable sporting experiences that bring people together."
            </p>
            <div className="w-24 h-1 cricket-gradient mx-auto rounded-full"></div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
