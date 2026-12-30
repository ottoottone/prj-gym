---
layout: default
title: Exercises
---

<div class="exercise-only-head">
  <p class="eyebrow">TUESDAY / SATURDAY · 60 MINUTES TOTAL · 20 MIN CARDIO + 40 MIN STRENGTH &amp; CORE</p>
  <h1>Exercises</h1>
  <div class="cardio-reference"><strong>Cardio reference</strong><span>Estimated maximum: ~177 bpm · Easy: 88–106 bpm · Steady moderate (e.g. elliptical): ~106–125 bpm.</span><small>Use the talk test too: you should be able to speak in short sentences. Heart-rate formulas are estimates; follow medical advice or device warnings if they differ.</small></div>
</div>

<div class="workout-switch" role="tablist" aria-label="Choose a workout set">
  <button class="set-tab is-active" type="button" role="tab" aria-selected="true" aria-controls="set-a" data-set="set-a">Set A <span>Upper push &amp; pull + legs · 60 min</span></button>
  <button class="set-tab" type="button" role="tab" aria-selected="false" aria-controls="set-b" data-set="set-b">Set B <span>Back, shoulders &amp; hips · 60 min</span></button>
</div>

{% for workout in site.data.workouts %}
<section class="workout plan-panel {{ workout.tone }}{% if workout.id == 'set-a' %} is-visible{% endif %}" id="{{ workout.id }}" role="tabpanel" aria-label="{{ workout.label }} — {{ workout.title }}">
  <div class="workout-head">
    <div>
      <p class="eyebrow">{{ workout.label }} · {{ workout.time }}</p>
      <h2>{{ workout.title }}</h2>
      {% if workout.pace %}
      <ul class="pace-strip" aria-label="Session time budget">
        {% for item in workout.pace %}<li>{{ item }}</li>{% endfor %}
      </ul>
      {% endif %}
    </div>
  </div>
  {% for block in workout.blocks %}
  <div class="block">
    <div class="block-label"><strong>{{ block.name }}</strong><span>{{ block.minutes }} min</span></div>
    <p>{{ block.detail }}</p>
    {% if block.exercises %}
    <div class="exercise-grid{% if block.exercises.size == 1 %} is-single{% elsif block.exercises.size == 3 %} is-three{% endif %}">
      {% for exercise in block.exercises %}
      <article class="exercise">
        <button class="exercise-thumb" type="button" data-modal="modal-{{ exercise.id }}" aria-label="Open movement guide for {{ exercise.name }}">
          <img src="{{ exercise.image | relative_url }}" alt="Illustration of {{ exercise.name }}" loading="lazy">
        </button>
        <div class="exercise-body">
          <p class="machine">{{ exercise.machine }}</p>
          <h3>{{ exercise.name }}</h3>
          {% if exercise.spot %}<p class="spot"><b>How to spot it:</b> {{ exercise.spot }}</p>{% endif %}
          <p>{{ exercise.cue }}</p>
          <p class="alternative"><b>If busy:</b> {{ exercise.alternative }}</p>
          <button class="exercise-open" type="button" data-modal="modal-{{ exercise.id }}">Open movement guide <span>↗</span></button>
        </div>
      </article>
      <dialog class="exercise-modal" id="modal-{{ exercise.id }}">
        <div class="modal-head">
          <div>
            <p class="eyebrow">MOVEMENT GUIDE</p>
            <h2>{{ exercise.name }}</h2>
            <p class="machine">{{ exercise.machine }}</p>
          </div>
          <button class="modal-close" type="button" data-close aria-label="Close movement guide">×</button>
        </div>
        <div class="modal-content">
          <img src="{{ exercise.image | relative_url }}" alt="Illustration of {{ exercise.name }}">
          <div class="modal-copy">
            {% if exercise.spot %}<div class="modal-spot"><strong>HOW TO SPOT IT</strong><p>{{ exercise.spot }}</p></div>{% endif %}
            <h3>How to do it</h3>
            <p>{{ exercise.steps }}</p>
            <p class="modal-alt"><strong>If busy:</strong> {{ exercise.alternative }}</p>
            <div class="attention"><strong>PAY ATTENTION</strong><p>{{ exercise.attention }}</p></div>
          </div>
        </div>
      </dialog>
      {% endfor %}
    </div>
    {% endif %}
  </div>
  {% endfor %}
</section>
{% endfor %}
