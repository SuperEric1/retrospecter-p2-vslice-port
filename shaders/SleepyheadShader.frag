#pragma header

uniform vec2 blurOffset;
		uniform float flIntensity;

		const int quality = 64;

		vec4 flixel_texture2DCustom(sampler2D bitmap, vec2 coord)
		{
			vec4 color = texture2D(bitmap, coord);
			if(!hasTransform)
			{
				return color;
			}

			for (int i = 1 ; i < quality ; i++)
			{
				float spl = float(i) / float(quality) * flIntensity;
				vec2 blurCoord = vec2(coord.x + (blurOffset.x * spl), coord.y + (blurOffset.y * spl));
				if(blurCoord.x > 0.9984) blurCoord.x = 0.9984;
				if(blurCoord.y > 0.9972) blurCoord.y = 0.9972;
				color += texture2D(bitmap, blurCoord);
			}
			color /= float(quality);
			return color;
		}

		void main()
		{
			gl_FragColor = flixel_texture2DCustom(bitmap, openfl_TextureCoordv);
		}
