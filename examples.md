## Basic

<div class="exampleWrapper">
<!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/basic.html) -->
<!-- The below content is automatically added from ./../apiExamples/basic.html -->
<auro-avatar></auro-avatar>
<!-- AURO-GENERATED-CONTENT:END -->
</div>
<auro-accordion alignRight>
<span slot="trigger">See code</span>
<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/basic.html) -->
<!-- The below code snippet is automatically added from ./../apiExamples/basic.html -->

<pre class="language-html"><code class="language-html">&lt;auro-avatar&gt;&lt;/auro-avatar&gt;</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->
</auro-accordion>

## Property and attribute examples

### Accessibility options

The `auro-avatar` element is hidden from screen readers by default. To make the avatar visible to screen readers, set the `ariaVisible` attribute and add `alt` text that describes the image.

<div class="exampleWrapper">
<!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/accessibility.html) -->
<!-- The below content is automatically added from ./../apiExamples/accessibility.html -->
<auro-avatar ariaVisible alt="beautiful image of the sky"></auro-avatar>
<!-- AURO-GENERATED-CONTENT:END -->
</div>
<auro-accordion alignRight>
<span slot="trigger">See code</span>
<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/accessibility.html) -->
<!-- The below code snippet is automatically added from ./../apiExamples/accessibility.html -->

<pre class="language-html"><code class="language-html">&lt;auro-avatar ariaVisible alt="beautiful image of the sky"&gt;&lt;/auro-avatar&gt;</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->
</auro-accordion>

### Airport code

Use the `code` attribute to show the image for an airport, such as `sea`. When the airport has no image, the avatar shows the default partner image.

<div class="exampleWrapper">
<!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/code.html) -->
<!-- The below content is automatically added from ./../apiExamples/code.html -->
<auro-avatar code="sea"></auro-avatar>
<!-- AURO-GENERATED-CONTENT:END -->
</div>
<auro-accordion alignRight>
<span slot="trigger">See code</span>
<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/code.html) -->
<!-- The below code snippet is automatically added from ./../apiExamples/code.html -->

<pre class="language-html"><code class="language-html">&lt;auro-avatar code="sea"&gt;&lt;/auro-avatar&gt;</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->
</auro-accordion>

### Custom images

Use the `img` attribute to show your own image. When `code` is set, the avatar ignores `img`.

<div class="exampleWrapper">
<!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/custom-image.html) -->
<!-- The below content is automatically added from ./../apiExamples/custom-image.html -->
<auro-avatar img="https://picsum.photos/200?random=0"></auro-avatar>
<auro-avatar img="https://picsum.photos/200?random=1" type="md"></auro-avatar>
<auro-avatar img="https://picsum.photos/200?random=2" type="sm"></auro-avatar>
<!-- AURO-GENERATED-CONTENT:END -->
</div>
<auro-accordion alignRight>
<span slot="trigger">See code</span>
<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/custom-image.html) -->
<!-- The below code snippet is automatically added from ./../apiExamples/custom-image.html -->

<pre class="language-html"><code class="language-html">&lt;auro-avatar img="https://picsum.photos/200?random=0"&gt;&lt;/auro-avatar&gt;
&lt;auro-avatar img="https://picsum.photos/200?random=1" type="md"&gt;&lt;/auro-avatar&gt;
&lt;auro-avatar img="https://picsum.photos/200?random=2" type="sm"&gt;&lt;/auro-avatar&gt;</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->
</auro-accordion>

### Size options

Use the `type` attribute to set the size of the avatar: `sm`, `md`, or the default large size. When you use `code`, a smaller size also loads a smaller image file.

<div class="exampleWrapper">
<!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/size.html) -->
<!-- The below content is automatically added from ./../apiExamples/size.html -->
<auro-avatar code="boi"></auro-avatar>
<auro-avatar type="md" code="anc"></auro-avatar>
<auro-avatar type="sm" code="mke"></auro-avatar>
<!-- AURO-GENERATED-CONTENT:END -->
</div>
<auro-accordion alignRight>
<span slot="trigger">See code</span>
<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/size.html) -->
<!-- The below code snippet is automatically added from ./../apiExamples/size.html -->

<pre class="language-html"><code class="language-html">&lt;auro-avatar code="boi"&gt;&lt;/auro-avatar&gt;
&lt;auro-avatar type="md" code="anc"&gt;&lt;/auro-avatar&gt;
&lt;auro-avatar type="sm" code="mke"&gt;&lt;/auro-avatar&gt;</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->
</auro-accordion>

## Common usage patterns

### Fallback images

When the airport image for a `code` isn't available, the avatar shows a default partner image instead.

<div class="exampleWrapper">
<!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/fallback.html) -->
<!-- The below content is automatically added from ./../apiExamples/fallback.html -->
<auro-avatar code="INVALID"></auro-avatar>
<!-- AURO-GENERATED-CONTENT:END -->
</div>
<auro-accordion alignRight>
<span slot="trigger">See code</span>
<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/fallback.html) -->
<!-- The below code snippet is automatically added from ./../apiExamples/fallback.html -->

<pre class="language-html"><code class="language-html">&lt;auro-avatar code="INVALID"&gt;&lt;/auro-avatar&gt;</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->
</auro-accordion>
