---
layout: default
title: Exercises
---

<div class="exercise-only-head">
  <p class="eyebrow">TUE / SAT · 60 MIN TOTAL · 20 CARDIO + 30 STRENGTH + 10 CORE</p>
  <h1>Exercises</h1>
  <div class="cardio-reference"><strong>Cardio reference</strong><span>Est. max ~177 bpm · Easy 88–106 bpm · Steady moderate ~106–125 bpm.</span><small>Use the talk test too: you should be able to speak in short sentences. Heart-rate formulas are estimates; follow medical advice or device warnings if they differ.</small></div>
</div>

<div class="workout-switch" role="tablist" aria-label="Choose a workout set">
  <button class="set-tab is-active" type="button" role="tab" aria-selected="true" aria-controls="set-a" data-set="set-a">Set A <span>Push, pull &amp; legs</span></button>
  <button class="set-tab" type="button" role="tab" aria-selected="false" aria-controls="set-b" data-set="set-b">Set B <span>Back, shoulders &amp; hips</span></button>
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
          <img src="{{ exercise.image | relative_url }}" alt="Illustration of {{ exercise.name }}" loading="lazy" width="1152" height="864">
          {% if exercise.sequence %}<span class="seq-badge" aria-hidden="true"><svg width="10" height="10" viewBox="0 0 10 10" fill="currentColor" aria-hidden="true"><polygon points="2,1 9,5 2,9"/></svg> {{ exercise.sequence.size }}-step demo</span>{% endif %}
        </button>
        <div class="exercise-body">
          <p class="machine">{{ exercise.machine }}</p>
          <h3>{{ exercise.name }}</h3>
          {% if exercise.spot %}<p class="spot"><b>How to spot it:</b> {{ exercise.spot }}</p>{% endif %}
          <p>{{ exercise.cue }}</p>
          <p class="alternative"><b>If busy:</b> {{ exercise.alternative }}</p>
          <button class="exercise-open" type="button" data-modal="modal-{{ exercise.id }}">{% if exercise.sequence %}Watch {{ exercise.sequence.size }}-step guide{% else %}Open movement guide{% endif %} <span>↗</span></button>
        </div>
      </article>
      {% endfor %}
    </div>
    {% endif %}
  </div>
  {% endfor %}
</section>
{% endfor %}

<div class="exercise-modals">
{%- for workout in site.data.workouts -%}
{%- for block in workout.blocks -%}
{%- if block.exercises -%}
{%- for exercise in block.exercises %}
<dialog class="exercise-modal" id="modal-{{ exercise.id }}" aria-labelledby="modal-title-{{ exercise.id }}">
  <div class="modal-head">
    <div class="modal-head-text">
      <p class="modal-eyebrow">MOVEMENT GUIDE{% if exercise.sequence %} · {{ exercise.sequence.size }}-STEP SEQUENCE{% endif %}</p>
      <h2 id="modal-title-{{ exercise.id }}">{{ exercise.name }}</h2>
      <p class="modal-machine">{{ exercise.machine }}</p>
    </div>
    <button class="modal-close" type="button" data-close aria-label="Close movement guide">×</button>
  </div>
  <div class="modal-content">
    <div class="modal-visual">
      {%- if exercise.sequence %}
      <div class="seq-player" data-seq-player data-mode="{{ exercise.sequence_mode | default: 'pingpong' }}">
        <div class="seq-stage">
          {%- for frame in exercise.sequence %}
          <img class="seq-frame{% if forloop.first %} is-active{% endif %}" src="{{ frame.image | relative_url }}" alt="{{ exercise.name }} — {{ frame.label }}: {{ frame.cue }}" data-step-index="{{ forloop.index0 }}" data-step-label="{{ frame.label }}" data-step-cue="{{ frame.cue }}" loading="lazy" width="1152" height="864">
          {%- endfor %}
          <div class="seq-hud">
            <span class="seq-pill" data-seq-label>{{ exercise.sequence[0].label }}</span>
            <button class="seq-toggle" type="button" data-seq-toggle aria-pressed="true"><svg class="icon-pause" width="11" height="11" viewBox="0 0 12 12" fill="currentColor" aria-hidden="true"><rect x="2" y="1.5" width="3" height="9" rx="0.8"/><rect x="7" y="1.5" width="3" height="9" rx="0.8"/></svg><svg class="icon-play" width="11" height="11" viewBox="0 0 12 12" fill="currentColor" aria-hidden="true"><polygon points="2.5,1.5 10.5,6 2.5,10.5"/></svg><span data-seq-toggle-label>Pause</span></button>
          </div>
        </div>
        <p class="seq-caption" data-seq-caption>{{ exercise.sequence[0].cue }}</p>
        <div class="seq-strip" data-steps="{{ exercise.sequence.size }}" role="group" aria-label="Movement steps for {{ exercise.name }}">
          {%- for frame in exercise.sequence %}
          <button class="seq-thumb{% if forloop.first %} is-active{% endif %}" type="button" data-seq-step="{{ forloop.index0 }}" aria-pressed="{% if forloop.first %}true{% else %}false{% endif %}">
            <img src="{{ frame.image | relative_url }}" alt="{{ frame.label }}" loading="lazy" width="1152" height="864">
            <span>{{ frame.label }}</span>
          </button>
          {%- endfor %}
        </div>
      </div>
      {%- else %}
      <img class="modal-single-img" src="{{ exercise.image | relative_url }}" alt="Illustration of {{ exercise.name }}" loading="lazy" width="1152" height="864">
      {%- endif %}
    </div>
    <div class="modal-copy">
      {%- if exercise.feel %}<div class="modal-feel"><strong>WHERE YOU SHOULD FEEL IT</strong><p>{{ exercise.feel }}</p></div>{% endif -%}
      {%- if exercise.spot %}<div class="modal-spot"><strong>HOW TO SPOT IT</strong><p>{{ exercise.spot }}</p></div>{% endif %}
      <h3>How to do it</h3>
      <p>{{ exercise.steps }}</p>
      {%- if exercise.form_check %}<div class="modal-check"><strong>QUICK FORM CHECK</strong><p>{{ exercise.form_check }}</p></div>{% endif %}
      <p class="modal-alt"><strong>If busy:</strong> {{ exercise.alternative }}</p>
      <div class="attention"><strong>PAY ATTENTION</strong><p>{{ exercise.attention }}</p></div>
    </div>
  </div>
</dialog>
{%- endfor -%}
{%- endif -%}
{%- endfor -%}
{%- endfor %}
</div>
