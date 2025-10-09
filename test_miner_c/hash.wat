;; hash.wat — tiny CPU-ish work function exported as "work"
(module
  (func $work (result i32)
    (local $i i32)
    (local.set $i (i32.const 0))
    (loop $loop
      local.set $i (i32.add (local.get $i) (i32.const 1))
      ;; loop 10k iterations (adjust to increase work)
      br_if $loop (i32.lt_s (local.get $i) (i32.const 10000))
    )
    local.get $i
  )
  (export "work" (func $work))
)
