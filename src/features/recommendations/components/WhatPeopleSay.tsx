import { AppLink } from '../../../components/ui/Link';
import { portfolioTestimonials } from '../../../content/testimonials';
import styles from './WhatPeopleSay.module.css';

export function WhatPeopleSay() {
  return (
    <section className={styles.section} id="recommendations" aria-labelledby="testimonials-title">
      <div className="container">
        <h2 className={styles.title} id="testimonials-title">
          What people say
        </h2>
        <ul className={styles.list}>
          {portfolioTestimonials.map((testimonial) => (
            <li className={styles.item} key={testimonial.author}>
              <figure>
                <blockquote className={styles.quote}>
                  <p>{testimonial.quote}</p>
                </blockquote>
                <figcaption className={styles.attribution}>
                  <span className={styles.author}>{testimonial.author}</span>
                  <span className={styles.role}>{testimonial.role}</span>
                </figcaption>
              </figure>
              <ul className={styles.links}>
                {testimonial.links.map((link) => (
                  <li key={link.href}>
                    <AppLink to={link.href}>
                      {link.label}
                      {link.external && <span aria-hidden="true"> ↗</span>}
                    </AppLink>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
