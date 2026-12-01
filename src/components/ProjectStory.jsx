import ResearchResults from './ResearchResults';

const stories = {
  'thermal-sr': {
    lead: 'What does it mean to recover detail that a satellite sensor did not capture?',
    summary: 'An exploration of thermal image enhancement, optical guidance and super-resolution—and the difference between a sharper-looking image and a defensible reconstruction.',
    sections: [
      {
        id: 'problem', title: 'The problem behind the pixels',
        paragraphs: [
          'Thermal imagery represents a different view of a scene from an ordinary photograph. In this project, the starting point is a lower-resolution thermal observation, and the question is how to produce a more detailed spatial representation without losing sight of what the original observation actually supports.',
          'Simply increasing the image dimensions does not answer that question. Interpolation can fill a larger grid, but the extra pixels are estimates. The interesting engineering problem is deciding what information should guide those estimates and how to check whether the resulting detail is meaningful.',
          'My contribution was AI development within a collaborative project. The work explores an image-processing path and neural super-resolution architectures, with evaluation remaining an essential part of establishing what either path can recover.'
        ]
      },
      {
        id: 'approach', title: 'Two routes toward a more detailed image',
        paragraphs: [
          'The processing implementation explores optical guidance, edge-preserving filtering and upsampling. The idea behind guidance is to use structural information from an optical image to help organize the spatial detail in the thermal output. Edge-preserving filtering offers a way to smooth an image while retaining transitions that may be useful to the reconstruction.',
          'This creates an important tradeoff: an edge visible in an optical image is not automatically a thermal boundary. Guidance is useful only insofar as it helps represent the thermal signal. A convincing visual result still needs to be checked for structure introduced by the guide rather than supported by the target observation.',
          'The source also defines SRCNN and residual super-resolution networks. These represent a learning-based route alongside the filtering and upsampling work. Architecture definitions show how a model could be constructed; they do not, on their own, demonstrate a trained model’s reconstruction performance.'
        ],
        steps: ['Low-resolution thermal observation', 'Guidance, filtering and upsampling', 'Candidate enhanced image', 'Comparison with genuine reference imagery'],
        stepCaption: 'Processing and validation concept. The final step describes the evidence needed to assess reconstruction quality.'
      },
      {
        id: 'challenge', title: 'The hardest part is deciding what “better” means',
        paragraphs: [
          'A visually sharper output is easy to appreciate, but visual sharpness is only one property of an image. For this project, the central evaluation challenge is separating improved presentation from recovered spatial information.',
          'A useful test needs genuine reference imagery and a clear comparison protocol. Comparing a reconstruction against an enlarged version of its own input cannot independently establish that missing detail has been recovered. The reference has to provide evidence beyond the transformation being tested.',
          'That distinction shapes how the project is presented here. The illustrations explain the system concept; they are not before-and-after experimental results. No reconstruction score is reported without the corresponding evidence needed to interpret it.'
        ],
        takeaway: 'More pixels are an output format. More reliable information is the research goal.'
      },
      {
        id: 'outcome', title: 'What the current work establishes',
        paragraphs: [
          'The current implementation provides a concrete exploration of guided enhancement and defines neural alternatives for spatial super-resolution. It makes the processing choices inspectable, while leaving trained reconstruction quality as a separate question.',
          'This is experimental project work. It does not establish deployment by ISRO or endorsement of the system. The meaningful outcome at this stage is the implementation and the evaluation questions it makes explicit, rather than a claim of operational satellite reconstruction.'
        ]
      },
      {
        id: 'next', title: 'Where I would take it next',
        paragraphs: [
          'The next step would be to assemble a reproducible evaluation around genuine paired imagery, document the training and inference path, and identify the exact checkpoint used for each learned result. A simple interpolation baseline would make it easier to see what the more complex methods actually add.',
          'I would also compare guided and unguided outputs, inspect where optical structure changes the result, and present failure cases alongside successful examples. That would turn a visually interesting enhancement workflow into a more testable account of what the system can—and cannot—recover.'
        ]
      }
    ]
  },
  neurodetect: {
    lead: 'Can choosing a model for the input work better than choosing one model for everything?',
    summary: 'A research case study comparing three MRI image classifiers and exploring quality-aware routing across original, noisy, blurred and low-contrast inputs.',
    sections: [
      {
        id: 'problem', title: 'Start with the condition of the image',
        paragraphs: [
          'NeuroDetect studies image classification under changing input conditions. Rather than treating every MRI image as an equally clean input, the experiments examine original images alongside noisy, blurred and low-contrast versions.',
          'The project asks two connected questions: how do different classifiers behave under those conditions, and can a quality-aware selection mechanism choose a useful classifier for each input? AQMC is the routing part of that investigation.',
          'As primary research developer in a collaborative academic project, my work covers model development, AQMC v1/v2 routing and experimental evaluation. The scope here is an image-classification experiment; the results do not establish clinical performance.'
        ]
      },
      {
        id: 'approach', title: 'Three baselines, then a routing decision',
        paragraphs: [
          'The comparison includes HOG-SVM, ResNet18 and EfficientNet-B0. HOG-SVM combines an explicitly designed image representation with a classifier, while the two neural architectures provide learned representations. Keeping all three in the study gives the routing system distinct alternatives to choose from.',
          'AQMC explores quality-aware model selection. Instead of assuming one fixed classifier should handle every input, the routing mechanism selects among the available models. The experiment then measures the performance of the resulting selection policy, not just the performance of the individual classifiers.',
          'This adds another decision that can succeed or fail. Even when a suitable classifier exists in the pool, the router still has to select it for the right inputs. A change in routing behavior is therefore interesting evidence, but is not sufficient evidence of improved accuracy.'
        ],
        steps: ['MRI image under a tested condition', 'Quality-aware routing', 'HOG-SVM / ResNet18 / EfficientNet-B0', 'Classification and evaluation'],
        stepCaption: 'Conceptual AQMC flow. Routing selects a classifier; the full policy must be evaluated against the fixed baselines.'
      },
      {
        id: 'results', title: 'What happened in the experiments',
        paragraphs: [
          'The evaluation set contains 46 images: 18 no-tumor and 28 tumor images. The reported baseline accuracies are 82.61% for HOG-SVM, 86.96% for ResNet18 and 91.30% for EfficientNet-B0. These figures belong to the evaluation set and should be kept separate from the development-set results.',
          'For original inputs, AQMC v1 reaches 82.61% and v2 reaches 86.96%. Version 2 improves on version 1 in that condition, but does not exceed the strongest reported fixed baseline. The relationship between the two routing versions also changes across degraded conditions.',
          'The routing counts make that behavior tangible. On original inputs, v2 selects EfficientNet-B0 for 30 of the 46 images. Under blur, it selects HOG-SVM for 31 images; under low contrast, that rises to 35. The policy reacts to input conditions, but changing its choices does not guarantee better predictions.'
        ],
        results: true
      },
      {
        id: 'challenge', title: 'Why the limits matter to the conclusion',
        paragraphs: [
          'With 46 evaluation images, one additional correct prediction changes accuracy by about 2.17 percentage points. Small numerical differences therefore need careful interpretation. The experiment is useful for examining behavior, but the sample size limits how much can be generalized from the percentages.',
          'Repeated use of the evaluation set and uncertain patient-level independence are further limitations. If related images cross the development and evaluation boundary, the evaluation may be less independent than it appears. These issues need to be resolved before making stronger claims.',
          'The clearest finding is that AQMC does not consistently outperform the fixed baselines. That is a useful research outcome: it identifies the routing policy as something that needs its own rigorous evaluation, rather than treating adaptive selection as an automatic improvement.'
        ],
        takeaway: 'A router that changes its mind is not necessarily a router that makes better decisions.'
      },
      {
        id: 'next', title: 'The next experiment I would run',
        paragraphs: [
          'I would first establish a patient-independent split and reserve a held-out test set for the final comparison. Model and routing choices would be made using development data, with the separation documented clearly enough for the experiment to be repeated.',
          'Then I would compare each fixed classifier with the routing policies under the same conditions, examine class-specific errors, and inspect the cases where routing helps or hurts. The aim would be to explain when adaptation earns its extra complexity, rather than optimizing a single headline accuracy number.'
        ]
      }
    ]
  }
};


export default function ProjectStory({ project }) {
  const story = stories[project.slug];
  const words = [story.lead, story.summary, ...story.sections.flatMap(s => [s.title, ...s.paragraphs])].join(' ').split(/\s+/).length;
  return <article className="project-story section-pad" aria-labelledby="story-title">
    <header className="story-header">
      <div className="story-meta"><span className="eyebrow">BEHIND THE PROJECT</span><span>{Math.max(1, Math.ceil(words / 200))} min read</span></div>
      <h2 id="story-title">{story.lead}</h2>
      <p>{story.summary}</p>
      <div className="story-byline"><span className="story-avatar" aria-hidden="true">K.</span><div><strong>Kaustav Chakraborty</strong><span>{project.contribution}</span></div></div>
    </header>
    <div className="story-layout">
      <nav className="story-toc" aria-label="In this case study"><span className="eyebrow">IN THIS STORY</span>{story.sections.map((section, i) => <button key={section.id} onClick={() => { const target = document.getElementById(`story-${section.id}`); target?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth', block: 'start' }); target?.focus({ preventScroll: true }); }}><span>0{i + 1}</span>{section.title}</button>)}</nav>
      <div className="story-content">{story.sections.map((section, i) => <section key={section.id} id={`story-${section.id}`} tabIndex={-1} className="story-section" aria-labelledby={`heading-${section.id}`}>
        <span className="eyebrow">CHAPTER 0{i + 1}</span><h3 id={`heading-${section.id}`}>{section.title}</h3>
        {section.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
        {section.steps && <figure className="story-flow"><ol>{section.steps.map(step => <li key={step}>{step}</li>)}</ol><figcaption>{section.stepCaption}</figcaption></figure>}
        {section.takeaway && <aside className="story-takeaway"><span className="eyebrow">THE TAKEAWAY</span><p>{section.takeaway}</p></aside>}
        {section.results && <ResearchResults />}
      </section>)}<div className="story-end"><span className="eyebrow">END OF CASE STUDY</span><p>{project.repo ? 'Explore the implementation behind this story.' : 'Explore another project to see how the approach changes with the problem.'}</p>{project.repo && <a className="text-link" href={`https://github.com/Kaustav-coder-hub/${project.repo}`} target="_blank" rel="noreferrer">Explore the repository ↗</a>}</div></div>
    </div>
  </article>;
}
