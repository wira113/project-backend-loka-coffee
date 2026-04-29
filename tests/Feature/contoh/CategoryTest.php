<?php

/** @var \Tests\TestCase $this */

test('example', function () {
    $response = $this->get('/');

    $response->assertStatus(200);
});
